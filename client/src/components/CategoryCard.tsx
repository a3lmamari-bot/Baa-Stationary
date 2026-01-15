import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface CategoryCardProps {
  slug: string;
  nameEn: string;
  nameAr: string;
  image: string;
  productCount?: number;
}

export function CategoryCard({ slug, nameEn, nameAr, image, productCount = 0 }: CategoryCardProps) {
  const { language } = useLanguage();
  const name = language === "ar" ? nameAr : nameEn;
  const ArrowIcon = language === "ar" ? ArrowLeft : ArrowRight;

  return (
    <Link href={`/shop?category=${slug}`}>
      <Card 
        className="group overflow-hidden hover-elevate cursor-pointer border-card-border"
        data-testid={`card-category-${slug}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="text-xl font-bold mb-1" data-testid={`text-category-name-${slug}`}>{name}</h3>
            {productCount > 0 && (
              <p className="text-sm text-white/80">
                {productCount} {language === "ar" ? "منتج" : "products"}
              </p>
            )}
            <div className="flex items-center gap-1 mt-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              <span>{language === "ar" ? "تصفح" : "Browse"}</span>
              <ArrowIcon className="h-4 w-4" />
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
