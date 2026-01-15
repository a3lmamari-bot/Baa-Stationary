import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  DollarSign, 
  Package, 
  Users, 
  ShoppingCart,
  TrendingUp,
  Shield,
  ShieldOff,
  BarChart3,
  Star
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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
}

export default function Admin() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { language, t } = useLanguage();
  const isRTL = language === "ar";
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated,
  });

  const { data: productSales, isLoading: salesLoading } = useQuery<ProductSale[]>({
    queryKey: ["/api/admin/product-sales"],
    enabled: isAuthenticated,
  });

  const { data: allOrders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/admin/orders"],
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
      toast({ title: isRTL ? "تم تحديث حالة الطلب" : "Order status updated" });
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
        <Card data-testid="card-stat-revenue">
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

        <Card data-testid="card-stat-orders">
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

        <Card data-testid="card-stat-customers">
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

        <Card data-testid="card-stat-products">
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

      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sales" data-testid="tab-sales">
            <BarChart3 className="h-4 w-4 mr-2" />
            {isRTL ? "المبيعات" : "Sales"}
          </TabsTrigger>
          <TabsTrigger value="orders" data-testid="tab-orders">
            <ShoppingCart className="h-4 w-4 mr-2" />
            {isRTL ? "الطلبات" : "Orders"}
          </TabsTrigger>
          <TabsTrigger value="users" data-testid="tab-users">
            <Shield className="h-4 w-4 mr-2" />
            {isRTL ? "المستخدمين" : "Users"}
          </TabsTrigger>
          <TabsTrigger value="customers" data-testid="tab-customers">
            <Users className="h-4 w-4 mr-2" />
            {isRTL ? "العملاء" : "Customers"}
          </TabsTrigger>
          <TabsTrigger value="products" data-testid="tab-products">
            <Package className="h-4 w-4 mr-2" />
            {isRTL ? "المنتجات" : "Products"}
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

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>{isRTL ? "جميع الطلبات" : "All Orders"}</CardTitle>
              <CardDescription>
                {isRTL ? "إدارة وتتبع جميع الطلبات" : "Manage and track all orders"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {ordersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20" />
                  ))}
                </div>
              ) : allOrders && allOrders.length > 0 ? (
                <div className="space-y-4">
                  {allOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-order-${order.id}`}
                    >
                      <div>
                        <p className="font-medium">
                          {isRTL ? "طلب #" : "Order #"}{order.id.slice(0, 8)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString(isRTL ? "ar" : "en")}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 flex-wrap">
                        <Badge 
                          variant={
                            order.status === "completed" ? "default" :
                            order.status === "pending" ? "secondary" :
                            "outline"
                          }
                        >
                          {order.status}
                        </Badge>
                        <span className="font-bold">${order.total}</span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateOrderStatusMutation.mutate({ 
                              orderId: order.id, 
                              status: "completed" 
                            })}
                            disabled={order.status === "completed"}
                            data-testid={`button-complete-order-${order.id}`}
                          >
                            {isRTL ? "إتمام" : "Complete"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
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
              {usersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allUsers && allUsers.length > 0 ? (
                <div className="space-y-4">
                  {allUsers.map((u) => (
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
              {customersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : allCustomers && allCustomers.length > 0 ? (
                <div className="space-y-4">
                  {allCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-customer-${customer.id}`}
                    >
                      <div>
                        <p className="font-medium">{customer.name || customer.email}</p>
                        <p className="text-sm text-muted-foreground">{customer.email}</p>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        {customer.country && (
                          <p>{customer.country}</p>
                        )}
                        {customer.phone && (
                          <p>{customer.phone}</p>
                        )}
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

        <TabsContent value="products">
          <Card>
            <CardHeader>
              <CardTitle>{isRTL ? "إدارة المنتجات" : "Product Management"}</CardTitle>
              <CardDescription>
                {isRTL ? "تحكم في حالة المخزون للمنتجات" : "Control stock status for products"}
              </CardDescription>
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
                      className="flex items-center justify-between p-4 border rounded-lg flex-wrap gap-4"
                      data-testid={`row-product-${product.id}`}
                    >
                      <div>
                        <p className="font-medium">
                          {isRTL ? product.nameAr : product.nameEn}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ${parseFloat(product.price).toFixed(2)} • {product.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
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
                            ? (isRTL ? "إخراج من المخزون" : "Out of Stock")
                            : (isRTL ? "إضافة للمخزون" : "In Stock")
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
                          {product.featured 
                            ? (isRTL ? "إلغاء التمييز" : "Unfeature")
                            : (isRTL ? "تمييز" : "Feature")
                          }
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  {isRTL ? "لا توجد منتجات" : "No products found"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
