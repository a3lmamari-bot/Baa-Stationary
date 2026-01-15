import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { 
  DollarSign, 
  Package, 
  Users, 
  ShoppingCart,
  TrendingUp,
  Shield,
  ShieldOff,
  BarChart3,
  Star,
  Plus,
  Edit,
  Mail,
  Phone,
  X,
  Trash2,
  Layers,
  ChevronUp,
  ChevronDown,
  Search,
  MessageSquare,
  Check
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
}

interface ProductSale {
  productId: string;
  productName: string;
  totalSold: number;
  revenue: number;
}

interface Order {
  id: string;
  customerId: string;
  items: any;
  total: string;
  status: string;
  createdAt: string;
}

interface OrderWithCustomer extends Order {
  customer: Customer | null;
}

interface RevenueDetail {
  orderId: string;
  orderDate: string | null;
  customerId: string;
  customerEmail: string;
  customerName: string;
  items: Array<{ productId: string; productName: string; quantity: number; price: number }>;
  total: string;
  status: string;
}

interface User {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  isAdmin: boolean | null;
  createdAt: Date | null;
}

interface Customer {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  country: string | null;
  createdAt: Date | null;
}

interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  price: string;
  category: string;
  inStock: boolean | null;
  featured: boolean | null;
  images: string[] | null;
}

interface Category {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string | null;
  descriptionAr: string | null;
  image: string | null;
  slug: string;
  sortOrder: number | null;
}

interface Review {
  id: string;
  productId: string;
  customerId: string | null;
  customerName: string;
  rating: number;
  comment: string | null;
  approved: boolean | null;
  createdAt: Date | null;
}

export default function Admin() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { language, t } = useLanguage();
  const isRTL = language === "ar";
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [userSearch, setUserSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [reviewSearch, setReviewSearch] = useState("");
  const [activeTab, setActiveTab] = useState("sales");

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated,
  });

  const { data: productSales, isLoading: salesLoading } = useQuery<ProductSale[]>({
    queryKey: ["/api/admin/product-sales"],
    enabled: isAuthenticated,
  });

  const { data: allOrders, isLoading: ordersLoading } = useQuery<OrderWithCustomer[]>({
    queryKey: ["/api/admin/orders-detailed"],
    enabled: isAuthenticated,
  });

  const { data: revenueDetails, isLoading: revenueLoading } = useQuery<RevenueDetail[]>({
    queryKey: ["/api/admin/revenue-detailed"],
    enabled: isAuthenticated,
  });

  const { data: allUsers, isLoading: usersLoading } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    enabled: isAuthenticated,
  });

  const { data: allCustomers, isLoading: customersLoading } = useQuery<Customer[]>({
    queryKey: ["/api/admin/customers"],
    enabled: isAuthenticated,
  });

  const { data: allProducts, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    enabled: isAuthenticated,
  });

  const { data: allCategories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
    enabled: isAuthenticated,
  });

  const { data: allReviews, isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/admin/reviews"],
    enabled: isAuthenticated,
  });

  const toggleAdminMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("PATCH", `/api/admin/users/${userId}/toggle-admin`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: isRTL ? "تم تحديث الصلاحيات" : "Permissions updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث الصلاحيات" : "Failed to update permissions", 
        variant: "destructive" 
      });
    }
  });

  const updateOrderStatusMutation = useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      return apiRequest("PATCH", `/api/admin/orders/${orderId}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/revenue-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: isRTL ? "تم تحديث حالة الطلب" : "Order status updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث حالة الطلب" : "Failed to update order status", 
        variant: "destructive" 
      });
    }
  });

  const toggleStockMutation = useMutation({
    mutationFn: async ({ productId, inStock }: { productId: string; inStock: boolean }) => {
      return apiRequest("PATCH", `/api/admin/products/${productId}`, { inStock });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: isRTL ? "تم تحديث حالة المخزون" : "Stock status updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث المخزون" : "Failed to update stock", 
        variant: "destructive" 
      });
    }
  });

  const toggleFeaturedMutation = useMutation({
    mutationFn: async ({ productId, featured }: { productId: string; featured: boolean }) => {
      return apiRequest("PATCH", `/api/admin/products/${productId}`, { featured });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products/featured"] });
      toast({ title: isRTL ? "تم تحديث حالة المميز" : "Featured status updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث المميز" : "Failed to update featured", 
        variant: "destructive" 
      });
    }
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      return apiRequest("DELETE", `/api/admin/products/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products/featured"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: isRTL ? "تم حذف المنتج" : "Product deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف المنتج" : "Failed to delete product", 
        variant: "destructive" 
      });
    }
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (data: { nameEn: string; nameAr: string; descriptionEn?: string; descriptionAr?: string; image?: string; slug: string }) => {
      return apiRequest("POST", "/api/admin/categories", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: isRTL ? "تم إضافة الفئة" : "Category added" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في إضافة الفئة" : "Failed to add category", 
        variant: "destructive" 
      });
    }
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Category> }) => {
      return apiRequest("PATCH", `/api/admin/categories/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: isRTL ? "تم تحديث الفئة" : "Category updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث الفئة" : "Failed to update category", 
        variant: "destructive" 
      });
    }
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (categoryId: string) => {
      return apiRequest("DELETE", `/api/admin/categories/${categoryId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: isRTL ? "تم حذف الفئة" : "Category deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف الفئة" : "Failed to delete category", 
        variant: "destructive" 
      });
    }
  });

  const reorderCategoriesMutation = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      return apiRequest("POST", "/api/admin/categories/reorder", { orderedIds });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: isRTL ? "تم إعادة ترتيب الفئات" : "Categories reordered" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في إعادة الترتيب" : "Failed to reorder", 
        variant: "destructive" 
      });
    }
  });

  const moveCategoryUp = (index: number) => {
    if (!allCategories || index === 0) return;
    const newOrder = [...allCategories];
    [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];
    reorderCategoriesMutation.mutate(newOrder.map(c => c.id));
  };

  const moveCategoryDown = (index: number) => {
    if (!allCategories || index === allCategories.length - 1) return;
    const newOrder = [...allCategories];
    [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
    reorderCategoriesMutation.mutate(newOrder.map(c => c.id));
  };

  const deleteOrderMutation = useMutation({
    mutationFn: async (orderId: string) => {
      return apiRequest("DELETE", `/api/admin/orders/${orderId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/revenue-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: isRTL ? "تم حذف الطلب" : "Order deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف الطلب" : "Failed to delete order", 
        variant: "destructive" 
      });
    }
  });

  const resetAllSalesMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/admin/orders`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/revenue-detailed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/product-sales"] });
      toast({ title: isRTL ? "تم تصفير المبيعات" : "All sales reset" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تصفير المبيعات" : "Failed to reset sales", 
        variant: "destructive" 
      });
    }
  });

  const deleteCustomerMutation = useMutation({
    mutationFn: async (customerId: string) => {
      return apiRequest("DELETE", `/api/admin/customers/${customerId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/customers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: isRTL ? "تم حذف العميل" : "Customer deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف العميل" : "Failed to delete customer", 
        variant: "destructive" 
      });
    }
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("DELETE", `/api/admin/users/${userId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: isRTL ? "تم حذف المستخدم" : "User deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف المستخدم" : "Failed to delete user", 
        variant: "destructive" 
      });
    }
  });

  const updateReviewMutation = useMutation({
    mutationFn: async ({ reviewId, data }: { reviewId: string; data: Partial<Review> }) => {
      return apiRequest("PATCH", `/api/admin/reviews/${reviewId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews/featured"] });
      toast({ title: isRTL ? "تم تحديث التعليق" : "Review updated" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في تحديث التعليق" : "Failed to update review", 
        variant: "destructive" 
      });
    }
  });

  const deleteReviewMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      return apiRequest("DELETE", `/api/admin/reviews/${reviewId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews/featured"] });
      toast({ title: isRTL ? "تم حذف التعليق" : "Review deleted" });
    },
    onError: () => {
      toast({ 
        title: isRTL ? "فشل في حذف التعليق" : "Failed to delete review", 
        variant: "destructive" 
      });
    }
  });

  // Filter reviews based on search
  const filteredReviews = allReviews?.filter(review => {
    if (!reviewSearch) return true;
    const searchLower = reviewSearch.toLowerCase();
    return (
      review.customerName.toLowerCase().includes(searchLower) ||
      review.comment?.toLowerCase().includes(searchLower) ||
      review.productId.toLowerCase().includes(searchLower)
    );
  });

  if (authLoading) {
    return (
      <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
        <div className="space-y-4">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto py-16 px-4 text-center" dir={isRTL ? "rtl" : "ltr"}>
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>{isRTL ? "تسجيل الدخول مطلوب" : "Login Required"}</CardTitle>
            <CardDescription>
              {isRTL 
                ? "يرجى تسجيل الدخول للوصول إلى لوحة التحكم"
                : "Please log in to access the admin dashboard"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <a href="/api/login" data-testid="button-admin-login">
                {isRTL ? "تسجيل الدخول" : "Log In"}
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user?.isAdmin) {
    return (
      <div className="container mx-auto py-16 px-4 text-center" dir={isRTL ? "rtl" : "ltr"}>
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-destructive">
              {isRTL ? "غير مصرح" : "Access Denied"}
            </CardTitle>
            <CardDescription>
              {isRTL 
                ? "ليس لديك صلاحيات المسؤول للوصول إلى هذه الصفحة"
                : "You don't have admin permissions to access this page"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <a href="/">{isRTL ? "العودة للرئيسية" : "Back to Home"}</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-admin-title">
            {isRTL ? "لوحة التحكم" : "Admin Dashboard"}
          </h1>
          <p className="text-muted-foreground">
            {isRTL ? `مرحباً، ${user.firstName || user.email}` : `Welcome, ${user.firstName || user.email}`}
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Shield className="h-3 w-3" />
          {isRTL ? "مسؤول" : "Admin"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card 
          data-testid="card-stat-revenue" 
          className="cursor-pointer hover-elevate transition-all"
          onClick={() => setActiveTab("revenue")}
        >
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isRTL ? "إجمالي الإيرادات" : "Total Revenue"}
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <div className="text-2xl font-bold">${stats?.totalRevenue.toFixed(2) || "0.00"}</div>
            )}
          </CardContent>
        </Card>

        <Card 
          data-testid="card-stat-orders"
          className="cursor-pointer hover-elevate transition-all"
          onClick={() => setActiveTab("orders")}
        >
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isRTL ? "الطلبات" : "Orders"}
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats?.totalOrders || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card 
          data-testid="card-stat-customers"
          className="cursor-pointer hover-elevate transition-all"
          onClick={() => setActiveTab("customers")}
        >
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isRTL ? "العملاء" : "Customers"}
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats?.totalCustomers || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card 
          data-testid="card-stat-products"
          className="cursor-pointer hover-elevate transition-all"
          onClick={() => setActiveTab("products")}
        >
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isRTL ? "المنتجات" : "Products"}
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats?.totalProducts || 0}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className={`flex-wrap h-auto gap-1 tabs-scroll w-full ${isRTL ? "justify-end" : "justify-start"}`}>
          <TabsTrigger value="sales" data-testid="tab-sales">
            <BarChart3 className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "المبيعات" : "Sales"}
          </TabsTrigger>
          <TabsTrigger value="revenue" data-testid="tab-revenue">
            <DollarSign className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "الإيرادات" : "Revenue"}
          </TabsTrigger>
          <TabsTrigger value="orders" data-testid="tab-orders">
            <ShoppingCart className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "الطلبات" : "Orders"}
          </TabsTrigger>
          <TabsTrigger value="users" data-testid="tab-users">
            <Shield className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "المستخدمين" : "Users"}
          </TabsTrigger>
          <TabsTrigger value="customers" data-testid="tab-customers">
            <Users className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "العملاء" : "Customers"}
          </TabsTrigger>
          <TabsTrigger value="featured" data-testid="tab-featured">
            <Star className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "المنتجات المميزة" : "Featured"}
          </TabsTrigger>
          <TabsTrigger value="products" data-testid="tab-products">
            <Package className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "المنتجات" : "Products"}
          </TabsTrigger>
          <TabsTrigger value="categories" data-testid="tab-categories">
            <Layers className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "الفئات" : "Categories"}
          </TabsTrigger>
          <TabsTrigger value="reviews" data-testid="tab-reviews">
            <MessageSquare className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {isRTL ? "التعليقات" : "Reviews"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sales">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                {isRTL ? "مبيعات المنتجات" : "Product Sales"}
              </CardTitle>
              <CardDescription>
                {isRTL ? "المبيعات والإيرادات حسب المنتج" : "Sales and revenue by product"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {salesLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : productSales && productSales.length > 0 ? (
                <div className="space-y-4">
                  {productSales.map((sale) => (
                    <div
                      key={sale.productId}
                      className="flex items-center justify-between p-4 border rounded-lg"
                      data-testid={`row-sale-${sale.productId}`}
                    >
                      <div>
                        <p className="font-medium">{sale.productName}</p>
                        <p className="text-sm text-muted-foreground">
                          {isRTL ? `${sale.totalSold} وحدة مباعة` : `${sale.totalSold} units sold`}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">${sale.revenue.toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? "إيرادات" : "revenue"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا توجد مبيعات بعد" : "No sales yet"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                {isRTL ? "تفاصيل الإيرادات" : "Revenue Details"}
              </CardTitle>
              <CardDescription>
                {isRTL ? "عرض تفصيلي للإيرادات ومصادرها" : "Detailed view of revenue and its sources"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {revenueLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-24" />
                  ))}
                </div>
              ) : revenueDetails && revenueDetails.length > 0 ? (
                <div className="space-y-4">
                  {revenueDetails.map((detail) => (
                    <div
                      key={detail.orderId}
                      className="p-4 border rounded-lg space-y-3"
                      data-testid={`row-revenue-${detail.orderId}`}
                    >
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div>
                          <p className="font-medium">
                            {isRTL ? "طلب #" : "Order #"}{detail.orderId.slice(0, 8)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {detail.orderDate 
                              ? new Date(detail.orderDate).toLocaleDateString(isRTL ? "ar" : "en", {
                                  weekday: 'long',
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })
                              : (isRTL ? "تاريخ غير معروف" : "Unknown date")
                            }
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">${parseFloat(detail.total).toFixed(2)}</p>
                          <Badge 
                            variant={detail.status === "completed" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {detail.status === "completed" ? (isRTL ? "مكتمل" : "Completed") :
                             detail.status === "pending" ? (isRTL ? "قيد الانتظار" : "Pending") :
                             detail.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="bg-muted/50 rounded-md p-3">
                        <p className="font-medium text-sm mb-2">{isRTL ? "مصدر الإيرادات:" : "Revenue Source:"}</p>
                        <div className="space-y-2">
                          {detail.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>
                                {item.productName} 
                                <span className="text-muted-foreground"> x{item.quantity}</span>
                              </span>
                              <span className="font-medium">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t">
                        <span>{isRTL ? "العميل:" : "Customer:"}</span>
                        <span className="font-medium text-foreground">
                          {detail.customerName !== "Unknown" ? detail.customerName : detail.customerEmail}
                        </span>
                        {detail.customerEmail && detail.customerEmail !== "Unknown" && (
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {detail.customerEmail}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا توجد إيرادات بعد" : "No revenue yet"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4 flex-wrap">
              <div>
                <CardTitle>{isRTL ? "جميع الطلبات" : "All Orders"}</CardTitle>
                <CardDescription>
                  {isRTL ? "إدارة وتتبع جميع الطلبات مع بيانات العملاء" : "Manage and track all orders with customer details"}
                </CardDescription>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  if (confirm(isRTL 
                    ? "هل أنت متأكد؟ سيتم حذف جميع الطلبات والمبيعات نهائياً!" 
                    : "Are you sure? This will permanently delete ALL orders and sales!"
                  )) {
                    resetAllSalesMutation.mutate();
                  }
                }}
                disabled={resetAllSalesMutation.isPending || !allOrders?.length}
                data-testid="button-reset-all-sales"
              >
                <Trash2 className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
                {isRTL ? "تصفير المبيعات" : "Reset All Sales"}
              </Button>
            </CardHeader>
            <CardContent>
              {ordersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-32" />
                  ))}
                </div>
              ) : allOrders && allOrders.length > 0 ? (
                <div className="space-y-4">
                  {allOrders.map((order) => {
                    const orderItems = Array.isArray(order.items) ? order.items : [];
                    return (
                      <div
                        key={order.id}
                        className="p-4 border rounded-lg space-y-3"
                        data-testid={`row-order-${order.id}`}
                      >
                        <div className="flex items-start justify-between flex-wrap gap-4">
                          <div>
                            <p className="font-medium text-lg">
                              {isRTL ? "طلب #" : "Order #"}{order.id.slice(0, 8)}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString(isRTL ? "ar" : "en", {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <Badge 
                              variant={
                                order.status === "completed" ? "default" :
                                order.status === "pending" ? "secondary" :
                                order.status === "shipped" ? "outline" :
                                "destructive"
                              }
                            >
                              {order.status === "completed" ? (isRTL ? "مكتمل" : "Completed") :
                               order.status === "pending" ? (isRTL ? "قيد الانتظار" : "Pending") :
                               order.status === "shipped" ? (isRTL ? "تم الشحن" : "Shipped") :
                               order.status}
                            </Badge>
                            <span className="font-bold text-lg">${order.total}</span>
                          </div>
                        </div>

                        {order.customer && (
                          <div className="bg-muted/50 rounded-md p-3 space-y-1">
                            <p className="font-medium text-sm">
                              {isRTL ? "بيانات العميل:" : "Customer Details:"}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                              {order.customer.name && (
                                <span>{order.customer.name}</span>
                              )}
                              {order.customer.email && (
                                <span className="flex items-center gap-1 text-muted-foreground">
                                  <Mail className="h-3 w-3" />
                                  {order.customer.email}
                                </span>
                              )}
                              {order.customer.phone && (
                                <span className="flex items-center gap-1 text-muted-foreground">
                                  <Phone className="h-3 w-3" />
                                  {order.customer.phone}
                                </span>
                              )}
                              {order.customer.country && (
                                <span className="text-muted-foreground">
                                  {order.customer.country}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {orderItems.length > 0 && (
                          <div className="text-sm">
                            <p className="font-medium mb-1">{isRTL ? "المنتجات:" : "Items:"}</p>
                            <div className="flex flex-wrap gap-2">
                              {orderItems.map((item: any, idx: number) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {item.nameEn || item.name || 'Product'} x{item.quantity || 1}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2 border-t">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateOrderStatusMutation.mutate({ 
                              orderId: order.id, 
                              status: "pending" 
                            })}
                            disabled={order.status === "pending" || updateOrderStatusMutation.isPending}
                            data-testid={`button-pending-order-${order.id}`}
                          >
                            {isRTL ? "قيد الانتظار" : "Pending"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateOrderStatusMutation.mutate({ 
                              orderId: order.id, 
                              status: "shipped" 
                            })}
                            disabled={order.status === "shipped" || updateOrderStatusMutation.isPending}
                            data-testid={`button-ship-order-${order.id}`}
                          >
                            {isRTL ? "تم الشحن" : "Shipped"}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => updateOrderStatusMutation.mutate({ 
                              orderId: order.id, 
                              status: "completed" 
                            })}
                            disabled={order.status === "completed" || updateOrderStatusMutation.isPending}
                            data-testid={`button-complete-order-${order.id}`}
                          >
                            {isRTL ? "إتمام" : "Complete"}
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              if (window.confirm(isRTL ? "هل أنت متأكد من حذف هذا الطلب؟" : "Are you sure you want to delete this order?")) {
                                deleteOrderMutation.mutate(order.id);
                              }
                            }}
                            disabled={deleteOrderMutation.isPending}
                            data-testid={`button-delete-order-${order.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا توجد طلبات بعد" : "No orders yet"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>{isRTL ? "إدارة المستخدمين" : "User Management"}</CardTitle>
              <CardDescription>
                {isRTL ? "منح وإزالة صلاحيات المسؤول" : "Grant and revoke admin permissions"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={isRTL ? "البحث عن مستخدم..." : "Search users..."}
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-users"
                />
              </div>
              {usersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allUsers && allUsers.length > 0 ? (
                <div className="space-y-4">
                  {allUsers
                    .filter((u) => {
                      if (!userSearch) return true;
                      const searchLower = userSearch.toLowerCase();
                      const fullName = `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase();
                      return fullName.includes(searchLower) || (u.email?.toLowerCase().includes(searchLower) ?? false);
                    })
                    .map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-user-${u.id}`}
                    >
                      <div>
                        <p className="font-medium">
                          {u.firstName || u.lastName 
                            ? `${u.firstName || ""} ${u.lastName || ""}`.trim()
                            : isRTL ? "مستخدم" : "User"
                          }
                        </p>
                        <p className="text-sm text-muted-foreground">{u.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {u.isAdmin ? (
                          <Badge variant="default" className="gap-1">
                            <Shield className="h-3 w-3" />
                            {isRTL ? "مسؤول" : "Admin"}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="gap-1">
                            <ShieldOff className="h-3 w-3" />
                            {isRTL ? "مستخدم" : "User"}
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          variant={u.isAdmin ? "destructive" : "default"}
                          onClick={() => toggleAdminMutation.mutate(u.id)}
                          disabled={u.id === user?.id || toggleAdminMutation.isPending}
                          data-testid={`button-toggle-admin-${u.id}`}
                        >
                          {u.isAdmin 
                            ? (isRTL ? "إزالة المسؤول" : "Remove Admin")
                            : (isRTL ? "جعله مسؤول" : "Make Admin")
                          }
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => {
                            if (window.confirm(isRTL ? "هل أنت متأكد من حذف هذا المستخدم؟" : "Are you sure you want to delete this user?")) {
                              deleteUserMutation.mutate(u.id);
                            }
                          }}
                          disabled={u.id === user?.id || deleteUserMutation.isPending}
                          data-testid={`button-delete-user-${u.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا يوجد مستخدمين" : "No users found"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>{isRTL ? "جميع العملاء" : "All Customers"}</CardTitle>
              <CardDescription>
                {isRTL ? "قائمة العملاء المسجلين" : "List of registered customers"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={isRTL ? "البحث عن عميل..." : "Search customers..."}
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-customers"
                />
              </div>
              {customersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allCustomers && allCustomers.length > 0 ? (
                <div className="space-y-4">
                  {allCustomers
                    .filter((customer) => {
                      if (!customerSearch) return true;
                      const searchLower = customerSearch.toLowerCase();
                      return (
                        (customer.name?.toLowerCase().includes(searchLower) ?? false) ||
                        customer.email.toLowerCase().includes(searchLower) ||
                        (customer.phone?.toLowerCase().includes(searchLower) ?? false) ||
                        (customer.country?.toLowerCase().includes(searchLower) ?? false)
                      );
                    })
                    .map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-customer-${customer.id}`}
                    >
                      <div>
                        <p className="font-medium">{customer.name || customer.email}</p>
                        <p className="text-sm text-muted-foreground">{customer.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right text-sm text-muted-foreground">
                          {customer.country && (
                            <p>{customer.country}</p>
                          )}
                          {customer.phone && (
                            <p>{customer.phone}</p>
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (window.confirm(isRTL ? "هل أنت متأكد من حذف هذا العميل؟" : "Are you sure you want to delete this customer?")) {
                              deleteCustomerMutation.mutate(customer.id);
                            }
                          }}
                          disabled={deleteCustomerMutation.isPending}
                          data-testid={`button-delete-customer-${customer.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا يوجد عملاء بعد" : "No customers yet"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="featured">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                {isRTL ? "المنتجات المميزة على الصفحة الرئيسية" : "Featured Products on Homepage"}
              </CardTitle>
              <CardDescription>
                {isRTL 
                  ? "إدارة المنتجات التي تظهر في قسم المنتجات المميزة على الصفحة الرئيسية" 
                  : "Manage products that appear in the Featured Products section on the homepage"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Currently Featured Products */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Star className="h-5 w-5 fill-current text-accent" />
                  {isRTL ? "المنتجات المميزة حالياً" : "Currently Featured"}
                  <Badge variant="secondary">
                    {allProducts?.filter(p => p.featured).length || 0}
                  </Badge>
                </h3>
                {productsLoading ? (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-24" />
                    ))}
                  </div>
                ) : allProducts?.filter(p => p.featured).length ? (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {allProducts.filter(p => p.featured).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-4 border rounded-lg bg-accent/10"
                        data-testid={`featured-product-${product.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {product.images?.[0] ? (
                            <img 
                              src={product.images[0]} 
                              alt={isRTL ? product.nameAr : product.nameEn}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-muted rounded flex items-center justify-center">
                              <Package className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-sm">
                              {isRTL ? product.nameAr : product.nameEn}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ${parseFloat(product.price).toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => toggleFeaturedMutation.mutate({ 
                            productId: product.id, 
                            featured: false 
                          })}
                          disabled={toggleFeaturedMutation.isPending}
                          data-testid={`button-remove-featured-${product.id}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 border rounded-lg bg-muted/30">
                    <Star className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      {isRTL ? "لا توجد منتجات مميزة. أضف منتجات من القائمة أدناه." : "No featured products. Add some from the list below."}
                    </p>
                  </div>
                )}
              </div>

              {/* Available Products to Feature */}
              <div>
                <h3 className="text-lg font-semibold mb-3">
                  {isRTL ? "المنتجات المتاحة للتمييز" : "Available Products to Feature"}
                </h3>
                {productsLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3, 4].map((i) => (
                      <Skeleton key={i} className="h-16" />
                    ))}
                  </div>
                ) : allProducts?.filter(p => !p.featured).length ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {allProducts.filter(p => !p.featured).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                        data-testid={`available-product-${product.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {product.images?.[0] ? (
                            <img 
                              src={product.images[0]} 
                              alt={isRTL ? product.nameAr : product.nameEn}
                              className="w-10 h-10 object-cover rounded"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                              <Package className="h-5 w-5 text-muted-foreground" />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-sm">
                              {isRTL ? product.nameAr : product.nameEn}
                            </p>
                            <div className="flex items-center gap-2">
                              <p className="text-xs text-muted-foreground">
                                ${parseFloat(product.price).toFixed(2)} • {product.category}
                              </p>
                              {!product.inStock && (
                                <Badge variant="destructive" className="text-xs">
                                  {isRTL ? "نفذ" : "Out"}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            onClick={() => toggleFeaturedMutation.mutate({ 
                              productId: product.id, 
                              featured: true 
                            })}
                            disabled={toggleFeaturedMutation.isPending}
                            data-testid={`button-add-featured-${product.id}`}
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            {isRTL ? "تمييز" : "Feature"}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setLocation(`/admin/products/${product.id}`)}
                            data-testid={`button-edit-available-${product.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">
                    {isRTL ? "جميع المنتجات مميزة بالفعل" : "All products are already featured"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle>{isRTL ? "إدارة المنتجات" : "Product Management"}</CardTitle>
                <CardDescription>
                  {isRTL ? "إضافة وتعديل وحذف المنتجات" : "Add, edit, and delete products"}
                </CardDescription>
              </div>
              <Button 
                onClick={() => setLocation("/admin/products/new")}
                data-testid="button-add-product"
              >
                <Plus className="h-4 w-4 mr-2" />
                {isRTL ? "إضافة منتج" : "Add Product"}
              </Button>
            </CardHeader>
            <CardContent>
              {productsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allProducts && allProducts.length > 0 ? (
                <div className="space-y-4">
                  {allProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4 hover-elevate cursor-pointer"
                      data-testid={`row-product-${product.id}`}
                      onClick={() => setLocation(`/admin/products/${product.id}`)}
                    >
                      <div>
                        <p className="font-medium">
                          {isRTL ? product.nameAr : product.nameEn}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ${parseFloat(product.price).toFixed(2)} • {product.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap" onClick={(e) => e.stopPropagation()}>
                        <Badge 
                          variant={product.inStock ? "default" : "destructive"}
                          className="gap-1"
                        >
                          {product.inStock 
                            ? (isRTL ? "متوفر" : "In Stock")
                            : (isRTL ? "نفذ المخزون" : "Out of Stock")
                          }
                        </Badge>
                        {product.featured && (
                          <Badge variant="secondary" className="gap-1">
                            <Star className="h-3 w-3" />
                            {isRTL ? "مميز" : "Featured"}
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          variant={product.inStock ? "destructive" : "default"}
                          onClick={() => toggleStockMutation.mutate({ 
                            productId: product.id, 
                            inStock: !product.inStock 
                          })}
                          disabled={toggleStockMutation.isPending}
                          data-testid={`button-toggle-stock-${product.id}`}
                        >
                          {product.inStock 
                            ? (isRTL ? "نفذ" : "Out")
                            : (isRTL ? "متوفر" : "Stock")
                          }
                        </Button>
                        <Button
                          size="sm"
                          variant={product.featured ? "outline" : "secondary"}
                          onClick={() => toggleFeaturedMutation.mutate({ 
                            productId: product.id, 
                            featured: !product.featured 
                          })}
                          disabled={toggleFeaturedMutation.isPending}
                          data-testid={`button-toggle-featured-${product.id}`}
                        >
                          <Star className={`h-4 w-4 ${product.featured ? "fill-current" : ""}`} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setLocation(`/admin/products/${product.id}`)}
                          data-testid={`button-edit-${product.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => {
                            if (window.confirm(isRTL ? "هل أنت متأكد من حذف هذا المنتج؟" : "Are you sure you want to delete this product?")) {
                              deleteProductMutation.mutate(product.id);
                            }
                          }}
                          disabled={deleteProductMutation.isPending}
                          data-testid={`button-delete-${product.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    {isRTL ? "لا توجد منتجات" : "No products found"}
                  </p>
                  <Button onClick={() => setLocation("/admin/products/new")}>
                    <Plus className="h-4 w-4 mr-2" />
                    {isRTL ? "إضافة أول منتج" : "Add First Product"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle>{isRTL ? "إدارة الفئات" : "Category Management"}</CardTitle>
                <CardDescription>
                  {isRTL ? "إضافة وتعديل وحذف وترتيب الفئات" : "Add, edit, delete, and reorder categories"}
                </CardDescription>
              </div>
              <Button 
                onClick={() => {
                  const nameEn = prompt(isRTL ? "اسم الفئة (إنجليزي):" : "Category name (English):");
                  if (!nameEn) return;
                  const nameAr = prompt(isRTL ? "اسم الفئة (عربي):" : "Category name (Arabic):");
                  if (!nameAr) return;
                  const slug = nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                  createCategoryMutation.mutate({ nameEn, nameAr, slug });
                }}
                disabled={createCategoryMutation.isPending}
                data-testid="button-add-category"
              >
                <Plus className="h-4 w-4 mr-2" />
                {isRTL ? "إضافة فئة" : "Add Category"}
              </Button>
            </CardHeader>
            <CardContent>
              {categoriesLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allCategories && allCategories.length > 0 ? (
                <div className="space-y-2">
                  {allCategories.map((category, index) => (
                    <div
                      key={category.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-category-${category.id}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => moveCategoryUp(index)}
                            disabled={index === 0 || reorderCategoriesMutation.isPending}
                            data-testid={`button-move-up-${category.id}`}
                          >
                            <ChevronUp className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => moveCategoryDown(index)}
                            disabled={index === allCategories.length - 1 || reorderCategoriesMutation.isPending}
                            data-testid={`button-move-down-${category.id}`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </div>
                        <div>
                          <p className="font-medium">
                            {isRTL ? category.nameAr : category.nameEn}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? category.nameEn : category.nameAr} • /{category.slug}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {allProducts?.filter(p => p.category === category.slug).length || 0} {isRTL ? "منتج" : "products"}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const nameEn = prompt(isRTL ? "اسم الفئة (إنجليزي):" : "Category name (English):", category.nameEn);
                            if (!nameEn) return;
                            const nameAr = prompt(isRTL ? "اسم الفئة (عربي):" : "Category name (Arabic):", category.nameAr);
                            if (!nameAr) return;
                            updateCategoryMutation.mutate({ id: category.id, data: { nameEn, nameAr } });
                          }}
                          disabled={updateCategoryMutation.isPending}
                          data-testid={`button-edit-category-${category.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => {
                            const productCount = allProducts?.filter(p => p.category === category.slug).length || 0;
                            const confirmMsg = productCount > 0 
                              ? (isRTL 
                                ? `هذه الفئة تحتوي على ${productCount} منتج. هل أنت متأكد من الحذف؟` 
                                : `This category has ${productCount} products. Are you sure you want to delete?`)
                              : (isRTL ? "هل أنت متأكد من حذف هذه الفئة؟" : "Are you sure you want to delete this category?");
                            if (window.confirm(confirmMsg)) {
                              deleteCategoryMutation.mutate(category.id);
                            }
                          }}
                          disabled={deleteCategoryMutation.isPending}
                          data-testid={`button-delete-category-${category.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    {isRTL ? "لا توجد فئات" : "No categories found"}
                  </p>
                  <Button 
                    onClick={() => {
                      const nameEn = prompt(isRTL ? "اسم الفئة (إنجليزي):" : "Category name (English):");
                      if (!nameEn) return;
                      const nameAr = prompt(isRTL ? "اسم الفئة (عربي):" : "Category name (Arabic):");
                      if (!nameAr) return;
                      const slug = nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                      createCategoryMutation.mutate({ nameEn, nameAr, slug });
                    }}
                    disabled={createCategoryMutation.isPending}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    {isRTL ? "إضافة أول فئة" : "Add First Category"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    {isRTL ? "إدارة التعليقات" : "Reviews Management"}
                  </CardTitle>
                  <CardDescription>
                    {isRTL 
                      ? `إجمالي التعليقات: ${allReviews?.length || 0}` 
                      : `Total Reviews: ${allReviews?.length || 0}`}
                  </CardDescription>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={isRTL ? "بحث في التعليقات..." : "Search reviews..."}
                    value={reviewSearch}
                    onChange={(e) => setReviewSearch(e.target.value)}
                    className="pl-10"
                    data-testid="input-review-search"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {reviewsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-24" />
                  ))}
                </div>
              ) : filteredReviews && filteredReviews.length > 0 ? (
                <div className="space-y-4">
                  {filteredReviews.map((review) => {
                    const product = allProducts?.find(p => p.id === review.productId);
                    return (
                      <div
                        key={review.id}
                        className="p-4 border rounded-lg space-y-3"
                        data-testid={`row-review-${review.id}`}
                      >
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium">{review.customerName}</span>
                              <Badge variant={review.approved ? "default" : "secondary"}>
                                {review.approved 
                                  ? (isRTL ? "معتمد" : "Approved") 
                                  : (isRTL ? "في الانتظار" : "Pending")}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`}
                                />
                              ))}
                              <span className="text-sm text-muted-foreground ml-2">
                                ({review.rating}/5)
                              </span>
                            </div>
                            {product && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {isRTL ? "المنتج:" : "Product:"} {isRTL ? product.nameAr : product.nameEn}
                              </p>
                            )}
                            {review.comment && (
                              <p className="text-sm mt-2 bg-muted/50 p-2 rounded">
                                "{review.comment}"
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-2">
                              {review.createdAt && new Date(review.createdAt).toLocaleString(isRTL ? 'ar-SA' : 'en-US', {
                                dateStyle: 'medium',
                                timeStyle: 'short'
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {!review.approved && (
                              <Button
                                size="icon"
                                variant="ghost"
                                className="text-green-600 hover:text-green-700"
                                onClick={() => {
                                  updateReviewMutation.mutate({ 
                                    reviewId: review.id, 
                                    data: { approved: true } 
                                  });
                                }}
                                disabled={updateReviewMutation.isPending}
                                data-testid={`button-approve-review-${review.id}`}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            )}
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => {
                                const newComment = prompt(
                                  isRTL ? "تعديل التعليق:" : "Edit comment:",
                                  review.comment || ""
                                );
                                if (newComment !== null) {
                                  updateReviewMutation.mutate({ 
                                    reviewId: review.id, 
                                    data: { comment: newComment } 
                                  });
                                }
                              }}
                              disabled={updateReviewMutation.isPending}
                              data-testid={`button-edit-review-${review.id}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="text-destructive hover:text-destructive"
                              onClick={() => {
                                if (window.confirm(
                                  isRTL 
                                    ? "هل أنت متأكد من حذف هذا التعليق؟" 
                                    : "Are you sure you want to delete this review?"
                                )) {
                                  deleteReviewMutation.mutate(review.id);
                                }
                              }}
                              disabled={deleteReviewMutation.isPending}
                              data-testid={`button-delete-review-${review.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    {reviewSearch 
                      ? (isRTL ? "لا توجد نتائج للبحث" : "No reviews match your search")
                      : (isRTL ? "لا توجد تعليقات بعد" : "No reviews yet")}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
