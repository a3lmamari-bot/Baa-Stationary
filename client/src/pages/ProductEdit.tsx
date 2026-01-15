import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/i18n";
import { useLocation, useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  ArrowLeft, 
  Save, 
  Trash2,
  Plus,
  Package
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import { insertProductSchema, type Product, type Category } from "@shared/schema";

const productFormSchema = insertProductSchema
  .pick({
    nameEn: true,
    nameAr: true,
    descriptionEn: true,
    descriptionAr: true,
    category: true,
    inStock: true,
    featured: true,
  })
  .extend({
    nameEn: z.string().min(1, "English name is required"),
    nameAr: z.string().min(1, "Arabic name is required"),
    category: z.string().min(1, "Category is required"),
    price: z.string().min(1, "Price is required"),
    weight: z.string().optional().nullable(),
    images: z.array(z.string()).default([]),
  });

type ProductFormValues = z.infer<typeof productFormSchema>;

export default function ProductEdit() {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/admin/products/:id");
  const productId = params?.id;
  const isNew = productId === "new";

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      nameEn: "",
      nameAr: "",
      descriptionEn: "",
      descriptionAr: "",
      price: "",
      category: "",
      weight: "",
      inStock: true,
      featured: false,
      images: [""],
    },
  });

  const { data: product, isLoading: productLoading } = useQuery<Product>({
    queryKey: ["/api/products", productId],
    enabled: !isNew && !!productId,
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  useEffect(() => {
    if (product && !isNew) {
      form.reset({
        nameEn: product.nameEn || "",
        nameAr: product.nameAr || "",
        descriptionEn: product.descriptionEn || "",
        descriptionAr: product.descriptionAr || "",
        price: product.price || "",
        category: product.category || "",
        weight: product.weight || "",
        inStock: product.inStock ?? true,
        featured: product.featured ?? false,
        images: product.images?.length ? product.images : [""],
      });
    }
  }, [product, isNew, form]);

  const createMutation = useMutation({
    mutationFn: async (data: ProductFormValues) => {
      const submitData = {
        nameEn: data.nameEn,
        nameAr: data.nameAr,
        descriptionEn: data.descriptionEn || null,
        descriptionAr: data.descriptionAr || null,
        price: data.price,
        category: data.category,
        weight: data.weight || null,
        inStock: data.inStock ?? true,
        featured: data.featured ?? false,
        images: data.images.filter(img => img.trim() !== ""),
      };
      return apiRequest("POST", "/api/admin/products", submitData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: isRTL ? "تم إنشاء المنتج بنجاح" : "Product created successfully" });
      setLocation("/admin");
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في إنشاء المنتج" : "Failed to create product", 
        variant: "destructive" 
      });
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data: ProductFormValues) => {
      const submitData = {
        nameEn: data.nameEn,
        nameAr: data.nameAr,
        descriptionEn: data.descriptionEn || null,
        descriptionAr: data.descriptionAr || null,
        price: data.price,
        category: data.category,
        weight: data.weight || null,
        inStock: data.inStock ?? true,
        featured: data.featured ?? false,
        images: data.images.filter(img => img.trim() !== ""),
      };
      return apiRequest("PATCH", `/api/admin/products/${productId}`, submitData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products", productId] });
      toast({ title: isRTL ? "تم تحديث المنتج بنجاح" : "Product updated successfully" });
      setLocation("/admin");
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث المنتج" : "Failed to update product", 
        variant: "destructive" 
      });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/admin/products/${productId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: isRTL ? "تم حذف المنتج" : "Product deleted" });
      setLocation("/admin");
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف المنتج" : "Failed to delete product", 
        variant: "destructive" 
      });
    }
  });

  const onSubmit = (data: ProductFormValues) => {
    if (isNew) {
      createMutation.mutate(data);
    } else {
      updateMutation.mutate(data);
    }
  };

  const handleDelete = () => {
    if (window.confirm(isRTL ? "هل أنت متأكد من حذف هذا المنتج؟" : "Are you sure you want to delete this product?")) {
      deleteMutation.mutate();
    }
  };

  const images = form.watch("images") || [""];

  const addImageField = () => {
    form.setValue("images", [...images, ""]);
  };

  const updateImage = (index: number, value: string) => {
    const newImages = [...images];
    newImages[index] = value;
    form.setValue("images", newImages);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    form.setValue("images", newImages.length > 0 ? newImages : [""]);
  };

  if (authLoading || (!isNew && productLoading)) {
    return (
      <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
        <Skeleton className="h-12 w-64 mb-6" />
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="container mx-auto py-16 px-4 text-center" dir={isRTL ? "rtl" : "ltr"}>
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>{isRTL ? "غير مصرح" : "Unauthorized"}</CardTitle>
            <CardDescription>
              {isRTL ? "ليس لديك صلاحية للوصول لهذه الصفحة" : "You don't have permission to access this page"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/admin")} className="w-full" data-testid="button-back-admin">
              {isRTL ? "العودة" : "Go Back"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setLocation("/admin")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">
            {isNew 
              ? (isRTL ? "إضافة منتج جديد" : "Add New Product")
              : (isRTL ? "تعديل المنتج" : "Edit Product")
            }
          </h1>
          {!isNew && product && (
            <p className="text-muted-foreground">{isRTL ? product.nameAr : product.nameEn}</p>
          )}
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  {isRTL ? "معلومات المنتج" : "Product Information"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="nameEn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{isRTL ? "الاسم (إنجليزي)" : "Name (English)"}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Product name in English"
                            data-testid="input-name-en"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="nameAr"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{isRTL ? "الاسم (عربي)" : "Name (Arabic)"}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="اسم المنتج بالعربية"
                            dir="rtl"
                            data-testid="input-name-ar"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="descriptionEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{isRTL ? "الوصف (إنجليزي)" : "Description (English)"}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Product description in English..."
                          rows={5}
                          data-testid="input-description-en"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="descriptionAr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{isRTL ? "الوصف (عربي)" : "Description (Arabic)"}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="وصف المنتج بالعربية..."
                          dir="rtl"
                          rows={5}
                          data-testid="input-description-ar"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid gap-4 sm:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{isRTL ? "السعر (USD)" : "Price (USD)"}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            data-testid="input-price"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{isRTL ? "الوزن (كجم)" : "Weight (kg)"}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            data-testid="input-weight"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{isRTL ? "الفئة" : "Category"}</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder={isRTL ? "اختر الفئة" : "Select category"} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categoriesLoading ? (
                              <div className="p-2 text-sm text-muted-foreground">
                                {isRTL ? "جاري التحميل..." : "Loading..."}
                              </div>
                            ) : categories && categories.length > 0 ? (
                              categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.slug}>
                                  {isRTL ? cat.nameAr : cat.nameEn}
                                </SelectItem>
                              ))
                            ) : (
                              <div className="p-2 text-sm text-muted-foreground">
                                {isRTL ? "لا توجد فئات" : "No categories"}
                              </div>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{isRTL ? "الصور" : "Images"}</CardTitle>
                  <CardDescription>
                    {isRTL ? "أضف روابط صور المنتج" : "Add product image URLs"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {images.map((img, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={img}
                        onChange={(e) => updateImage(index, e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        data-testid={`input-image-${index}`}
                      />
                      {images.length > 1 && (
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          onClick={() => removeImage(index)}
                          data-testid={`button-remove-image-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addImageField}
                    className="w-full"
                    data-testid="button-add-image"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    {isRTL ? "إضافة صورة" : "Add Image"}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{isRTL ? "الحالة" : "Status"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="inStock"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between gap-2">
                        <FormLabel className="cursor-pointer">
                          {isRTL ? "متوفر في المخزون" : "In Stock"}
                        </FormLabel>
                        <FormControl>
                          <Switch
                            checked={field.value ?? true}
                            onCheckedChange={field.onChange}
                            data-testid="switch-in-stock"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="featured"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between gap-2">
                        <FormLabel className="cursor-pointer">
                          {isRTL ? "منتج مميز" : "Featured Product"}
                        </FormLabel>
                        <FormControl>
                          <Switch
                            checked={field.value ?? false}
                            onCheckedChange={field.onChange}
                            data-testid="switch-featured"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <div className="flex gap-3 flex-wrap">
                <Button 
                  type="submit" 
                  className="flex-1"
                  disabled={isPending}
                  data-testid="button-save"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isPending
                    ? (isRTL ? "جاري الحفظ..." : "Saving...")
                    : (isRTL ? "حفظ المنتج" : "Save Product")
                  }
                </Button>
                {!isNew && (
                  <Button 
                    type="button"
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={deleteMutation.isPending}
                    data-testid="button-delete"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    {deleteMutation.isPending 
                      ? (isRTL ? "جاري الحذف..." : "Deleting...")
                      : (isRTL ? "حذف" : "Delete")
                    }
                  </Button>
                )}
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
