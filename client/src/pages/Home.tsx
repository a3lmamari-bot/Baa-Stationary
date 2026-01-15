import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { FeaturedBanner } from "@/components/FeaturedBanner";
import { ValueProps } from "@/components/ValueProps";
import { ReviewCard } from "@/components/ReviewCard";
import { useLanguage } from "@/lib/i18n";
import type { Product, Review } from "@shared/schema";

import notebooksImg from "@assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg";
import plannersImg from "@assets/stock_images/planner_journal_diar_79a51bda.jpg";

const defaultCategories = [
  { slug: "notebooks", nameEn: "Notebooks", nameAr: "دفاتر", image: notebooksImg },
  { slug: "planners", nameEn: "Planners", nameAr: "مخططات", image: plannersImg },
  { slug: "new-offers", nameEn: "New Offers", nameAr: "عروض جديدة", image: notebooksImg },
];

export default function Home() {
  const { t, language } = useLanguage();
  const ArrowIcon = language === "ar" ? ArrowLeft : ArrowRight;

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: featuredProducts } = useQuery<Product[]>({
    queryKey: ["/api/products/featured"],
  });

  const { data: bestSellers, isLoading: bestSellersLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/best-sellers"],
  });

  const { data: reviews } = useQuery<Review[]>({
    queryKey: ["/api/reviews/featured"],
  });

  const displayProducts = products?.slice(0, 8) || [];
  const displayFeatured = featuredProducts || displayProducts.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Featured Banner */}
      {displayFeatured.length > 0 && (
        <FeaturedBanner products={displayFeatured} />
      )}

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">{t("nav.categories")}</h2>
            <Link href="/categories">
              <Button variant="ghost" className="gap-2 group">
                {language === "ar" ? "عرض الكل" : "View All"}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {defaultCategories.map((category) => (
              <CategoryCard
                key={category.slug}
                {...category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">{t("products.featured")}</h2>
            <Link href="/shop">
              <Button variant="ghost" className="gap-2 group">
                {language === "ar" ? "عرض الكل" : "View All"}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[3/4] w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : displayFeatured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayFeatured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                {language === "ar" ? "لا توجد منتجات مميزة" : "No featured products yet"}
              </p>
              <Link href="/shop">
                <Button>{t("hero.explore")}</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-accent" />
              {language === "ar" ? "الأكثر مبيعاً" : "Best Sellers"}
            </h2>
            <Link href="/shop">
              <Button variant="ghost" className="gap-2 group">
                {language === "ar" ? "عرض الكل" : "View All"}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
          </div>

          {bestSellersLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[3/4] w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (bestSellers && bestSellers.length > 0) || (displayProducts.length > 0) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {(bestSellers && bestSellers.length > 0 ? bestSellers : displayProducts).slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                {language === "ar" ? "لا توجد منتجات مباعة بعد" : "No sales data yet"}
              </p>
              <Link href="/shop">
                <Button>{t("hero.explore")}</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Value Props */}
      <ValueProps />

      {/* Customer Reviews */}
      {reviews && reviews.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              {t("reviews.title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.slice(0, 6).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
