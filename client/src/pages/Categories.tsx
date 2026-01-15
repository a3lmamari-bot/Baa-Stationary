import { CategoryCard } from "@/components/CategoryCard";
import { useLanguage } from "@/lib/i18n";

import notebooksImg from "@assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg";
import plannersImg from "@assets/stock_images/planner_journal_diar_79a51bda.jpg";
import digitalImg from "@assets/stock_images/planner_journal_diar_2664e774.jpg";

const categories = [
  { slug: "notebooks", nameEn: "Notebooks", nameAr: "دفاتر", image: notebooksImg, productCount: 2 },
  { slug: "planners", nameEn: "Planners", nameAr: "مخططات", image: plannersImg, productCount: 3 },
  { slug: "new-offers", nameEn: "New Offers", nameAr: "عروض جديدة", image: notebooksImg, productCount: 2 },
  { slug: "digital", nameEn: "Digital Products", nameAr: "منتجات رقمية", image: digitalImg, productCount: 0 },
];

export default function Categories() {
  const { t, language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">{t("nav.categories")}</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <CategoryCard
            key={category.slug}
            slug={category.slug}
            nameEn={category.nameEn}
            nameAr={category.nameAr}
            image={category.image}
            productCount={category.productCount}
          />
        ))}
      </div>
    </div>
  );
}
