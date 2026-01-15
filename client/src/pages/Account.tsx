import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  User, 
  Mail, 
  LogIn, 
  LogOut, 
  ShoppingBag, 
  Shield,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import { SiGoogle, SiGithub, SiApple } from "react-icons/si";

export default function Account() {
  const { user, isLoading, isAuthenticated, logout, isLoggingOut } = useAuth();
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const getUserInitials = () => {
    if (!user) return "?";
    if (user.firstName || user.lastName) {
      return `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();
    }
    return user.email?.[0]?.toUpperCase() || "U";
  };

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-lg" dir={isRTL ? "rtl" : "ltr"}>
        <Card className="border-card-border">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <User className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">
              {isRTL ? "تسجيل الدخول / إنشاء حساب" : "Sign In / Create Account"}
            </CardTitle>
            <CardDescription>
              {isRTL 
                ? "سجل دخولك للوصول إلى حسابك وطلباتك" 
                : "Sign in to access your account and orders"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button 
              size="lg" 
              className="w-full gap-3"
              onClick={handleLogin}
              data-testid="button-login"
            >
              <LogIn className="h-5 w-5" />
              {isRTL ? "تسجيل الدخول" : "Sign In"}
            </Button>

            <div className="relative">
              <Separator />
              <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
                {isRTL ? "أو" : "or"}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-center text-muted-foreground">
                {isRTL ? "سجل الدخول باستخدام:" : "Sign in with:"}
              </p>
              <div className="flex justify-center gap-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={handleLogin}
                  data-testid="button-login-google"
                >
                  <SiGoogle className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={handleLogin}
                  data-testid="button-login-github"
                >
                  <SiGithub className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={handleLogin}
                  data-testid="button-login-apple"
                >
                  <SiApple className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={handleLogin}
                  data-testid="button-login-email"
                >
                  <Mail className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-center text-muted-foreground">
                {isRTL 
                  ? "يتم التسجيل تلقائياً عند أول تسجيل دخول" 
                  : "Account is created automatically on first sign in"}
              </p>
            </div>

            <Separator />

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                {isRTL ? "تريد التسوق أولاً؟" : "Want to shop first?"}
              </p>
              <Link href="/shop">
                <Button variant="ghost" className="gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  {isRTL ? "تصفح المتجر" : "Browse Shop"}
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl" dir={isRTL ? "rtl" : "ltr"}>
      <Card className="border-card-border">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {getUserInitials()}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">
                {user?.firstName || user?.lastName 
                  ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
                  : isRTL ? "مرحباً بك!" : "Welcome!"}
              </CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {user?.email}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {user?.isAdmin && (
            <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">
                {isRTL ? "حساب مدير" : "Admin Account"}
              </span>
              <Link href="/admin" className="ml-auto">
                <Button size="sm" variant="outline">
                  {isRTL ? "لوحة التحكم" : "Dashboard"}
                </Button>
              </Link>
            </div>
          )}

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              {isRTL ? "روابط سريعة" : "Quick Links"}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/shop">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  {isRTL ? "تصفح المتجر" : "Browse Shop"}
                </Button>
              </Link>
              <Link href="/categories">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <ArrowIcon className="h-4 w-4" />
                  {isRTL ? "التصنيفات" : "Categories"}
                </Button>
              </Link>
            </div>
          </div>

          <Separator />

          <Button 
            variant="destructive" 
            className="w-full gap-2"
            onClick={() => logout()}
            disabled={isLoggingOut}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4" />
            {isLoggingOut 
              ? (isRTL ? "جاري تسجيل الخروج..." : "Logging out...") 
              : (isRTL ? "تسجيل الخروج" : "Log Out")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
