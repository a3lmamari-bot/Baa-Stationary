import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart, Package, Truck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { StarRating } from "@/components/StarRating";
import { ReviewCard } from "@/components/ReviewCard";
import { ReviewForm } from "@/components/ReviewForm";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart } from "@/lib/cart";
import type { Product, Review } from "@shared/schema";

import img1 from "@assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg";
import img2 from "@assets/stock_images/colorful_notebooks_j_8992d435.jpg";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  const { data: reviews } = useQuery<Review[]>({
    queryKey: ["/api/reviews", id],
    enabled: !!id,
  });

  const { data: relatedProducts } = useQuery<Product[]>({
    queryKey: ["/api/products/related", product?.category],
    enabled: !!product?.category,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {language === "ar" ? "المنتج غير موجود" : "Product not found"}
        </h1>
        <Link href="/shop">
          <Button>{t("cart.continueShopping")}</Button>
        </Link>
      </div>
    );
  }

  const name = language === "ar" ? product.nameAr : product.nameEn;
  const description = language === "ar" ? product.descriptionAr : product.descriptionEn;
  const price = parseFloat(product.price);
  const images = product.images?.length ? product.images : [img1, img2];
  const colors = product.colors || [];

  const averageRating = reviews?.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor || colors[0]);
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">
          {t("nav.home")}
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-foreground transition-colors">
          {t("nav.shop")}
        </Link>
        <span>/</span>
        <span className="text-foreground">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={images[selectedImageIndex]}
              alt={name}
              className="w-full h-full object-cover"
            />
            
            {images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full"
                  onClick={handlePrevImage}
                  data-testid="button-image-prev"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full"
                  onClick={handleNextImage}
                  data-testid="button-image-next"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-accent text-accent-foreground">
                  {language === "ar" ? "مميز" : "Featured"}
                </Badge>
              )}
              {product.isDigital && (
                <Badge variant="secondary">{t("products.digital")}</Badge>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all touch-target ${
                    idx === selectedImageIndex
                      ? "border-primary"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  data-testid={`button-thumbnail-${idx}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-product-title">
              {name}
            </h1>
            
            {/* Rating */}
            {reviews && reviews.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={Math.round(averageRating)} />
                <span className="text-sm text-muted-foreground">
                  ({reviews.length} {t("products.reviews")})
                </span>
              </div>
            )}

            <p className="text-2xl md:text-3xl font-bold text-primary" data-testid="text-product-price">
              {formatPrice(price)}
            </p>
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            {product.inStock ? (
              <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                {t("products.inStock")}
              </Badge>
            ) : (
              <Badge variant="destructive">{t("products.outOfStock")}</Badge>
            )}
            
            {product.weight && (
              <span className="text-sm text-muted-foreground">
                {t("products.weight")}: {product.weight} {t("general.kg")}
              </span>
            )}
          </div>

          {/* Color Selection */}
          {colors.length > 0 && (
            <div>
              <label className="text-sm font-medium mb-2 block">
                {t("products.selectColor")}
              </label>
              <div className="flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-muted hover:border-muted-foreground"
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                    data-testid={`button-color-${color}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              {t("products.quantity")}
            </label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                data-testid="button-quantity-decrease"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                data-testid="button-quantity-increase"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Add to Cart */}
          <Button
            size="lg"
            className="w-full gap-2"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            data-testid="button-add-to-cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {t("products.addToCart")}
          </Button>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-card-border">
              <CardContent className="flex items-center gap-3 p-4">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">{t("value.freeShipping")}</p>
                  <p className="text-xs text-muted-foreground">{t("value.freeShippingDesc")}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-card-border">
              <CardContent className="flex items-center gap-3 p-4">
                <Package className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">{t("value.quality")}</p>
                  <p className="text-xs text-muted-foreground">{t("value.qualityDesc")}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Tabs: Description & Reviews */}
      <Tabs defaultValue="description" className="mt-12">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="description" data-testid="tab-description">
            {t("products.description")}
          </TabsTrigger>
          <TabsTrigger value="reviews" data-testid="tab-reviews">
            {t("products.reviews")} ({reviews?.length || 0})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="description" className="mt-6">
          <Card className="border-card-border">
            <CardContent className="p-6 prose dark:prose-invert max-w-none">
              {description ? (
                <div 
                  className="whitespace-pre-line"
                  dir={language === "ar" ? "rtl" : "ltr"}
                  style={{ textAlign: language === "ar" ? "right" : "left" }}
                >
                  {description}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  {language === "ar" ? "لا يوجد وصف متاح" : "No description available"}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reviews" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-4">
              {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))
              ) : (
                <Card className="border-card-border">
                  <CardContent className="p-8 text-center">
                    <Star className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">{t("products.noReviews")}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Review Form */}
            <Card className="border-card-border h-fit">
              <CardHeader>
                <CardTitle>{t("products.writeReview")}</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewForm productId={id!} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">
            {language === "ar" ? "منتجات ذات صلة" : "Related Products"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
