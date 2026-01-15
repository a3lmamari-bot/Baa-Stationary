import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import type { Product } from "@shared/schema";

import img1 from "@assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg";
import img2 from "@assets/stock_images/planner_journal_diar_79a51bda.jpg";
import img3 from "@assets/stock_images/art_supplies_markers_b8c05187.jpg";

interface FeaturedBannerProps {
  products: Product[];
}

const fallbackImages = [img1, img2, img3];

export function FeaturedBanner({ products }: FeaturedBannerProps) {
  const { language } = useLanguage();
  const { formatPrice } = useCurrency();
  const [currentIndex, setCurrentIndex] = useState(0);

  const displayProducts = products.length > 0 ? products : [];

  useEffect(() => {
    if (displayProducts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [displayProducts.length]);

  if (displayProducts.length === 0) {
    return null;
  }

  const currentProduct = displayProducts[currentIndex];
  const name = language === "ar" ? currentProduct.nameAr : currentProduct.nameEn;
  const description = language === "ar" ? currentProduct.descriptionAr : currentProduct.descriptionEn;
  const image = currentProduct.images?.[0] || fallbackImages[currentIndex % fallbackImages.length];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + displayProducts.length) % displayProducts.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayProducts.length);
  };

  return (
    <section className="relative bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover transition-all duration-500"
                key={currentIndex}
              />
            </div>
            
            {/* Navigation Arrows */}
            {displayProducts.length > 1 && (
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full shadow-lg"
                  onClick={handlePrev}
                  data-testid="button-banner-prev"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full shadow-lg"
                  onClick={handleNext}
                  data-testid="button-banner-next"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-start">
            <span className="text-sm font-medium text-accent uppercase tracking-wider mb-2 block">
              {language === "ar" ? "الأكثر مبيعاً" : "Best Seller"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-banner-title">
              {name}
            </h2>
            {description && (
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {description}
              </p>
            )}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <span className="text-2xl font-bold text-primary">
                {formatPrice(parseFloat(currentProduct.price))}
              </span>
              <Link href={`/product/${currentProduct.id}`}>
                <Button size="lg" data-testid="button-banner-shop">
                  {language === "ar" ? "تسوق الآن" : "Shop Now"}
                </Button>
              </Link>
            </div>

            {/* Dots Indicator */}
            {displayProducts.length > 1 && (
              <div className="flex justify-center lg:justify-start gap-2 mt-6">
                {displayProducts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    data-testid={`button-dot-${index}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
