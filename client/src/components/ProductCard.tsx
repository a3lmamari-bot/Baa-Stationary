import { useLocation } from "wouter";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart } from "@/lib/cart";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  reviewCount?: number;
}

export function ProductCard({ product, averageRating = 0, reviewCount = 0 }: ProductCardProps) {
  const { t, language } = useLanguage();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const [, navigate] = useLocation();

  const name = language === "ar" ? product.nameAr : product.nameEn;
  const price = parseFloat(product.price);
  const image = product.images?.[0] || "/placeholder.jpg";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, product.colors?.[0]);
  };

  const handleNavigate = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Card 
      className="group overflow-hidden product-card-hover border-card-border cursor-pointer"
      data-testid={`card-product-${product.id}`}
      onClick={handleNavigate}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-accent text-accent-foreground">
              {language === "ar" ? "مميز" : "Featured"}
            </Badge>
          )}
          {product.isDigital && (
            <Badge variant="secondary">
              {t("products.digital")}
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive">
              {t("products.outOfStock")}
            </Badge>
          )}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            data-testid={`button-quick-add-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              handleNavigate();
            }}
            data-testid={`button-quick-view-${product.id}`}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>

        {/* Color Options Preview */}
        {product.colors && product.colors.length > 0 && (
          <div className="absolute bottom-3 left-3 flex gap-1">
            {product.colors.slice(0, 4).map((color, idx) => (
              <div
                key={idx}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <div className="w-4 h-4 rounded-full border-2 border-white shadow-sm bg-muted flex items-center justify-center">
                <span className="text-[8px] font-bold">+{product.colors.length - 4}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-medium text-foreground line-clamp-2 mb-2 hover:text-primary transition-colors" data-testid={`text-product-name-${product.id}`}>
          {name}
        </h3>

        {/* Rating */}
        {reviewCount > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-3 w-3 ${
                    star <= averageRating ? "star-filled fill-current" : "star-empty"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({reviewCount})</span>
          </div>
        )}

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
            {formatPrice(price)}
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="gap-1"
            data-testid={`button-add-cart-${product.id}`}
          >
            <ShoppingCart className="h-3 w-3" />
            <span className="hidden sm:inline">{t("products.addToCart")}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
