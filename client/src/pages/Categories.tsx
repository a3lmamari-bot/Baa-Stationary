import { CategoryCard } from "@/components/CategoryCard";
import { useLanguage } from "@/lib/i18n";

import notebooksImg from "@assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg";
import pensImg from "@assets/stock_images/premium_pens_pencils_68590017.jpg";
import plannersImg from "@assets/stock_images/planner_journal_diar_79a51bda.jpg";
import artImg from "@assets/stock_images/art_supplies_markers_b8c05187.jpg";
import officeImg from "@assets/stock_images/desk_office_workspac_1801a1b8.jpg";
import digitalImg from "@assets/stock_images/planner_journal_diar_2664e774.jpg";

const categories = [
  { slug: "notebooks", nameEn: "Notebooks", nameAr: "دفاتر", image: notebooksImg, productCount: 24 },
  { slug: "pens", nameEn: "Pens & Pencils", nameAr: "أقلام", image: pensImg, productCount: 36 },
  { slug: "planners", nameEn: "Planners", nameAr: "مخططات", image: plannersImg, productCount: 18 },
  { slug: "art-supplies", nameEn: "Art Supplies", nameAr: "أدوات فنية", image: artImg, productCount: 42 },
  { slug: "office", nameEn: "Office Supplies", nameAr: "مستلزمات مكتبية", image: officeImg, productCount: 30 },
  { slug: "digital", nameEn: "Digital Products", nameAr: "منتجات رقمية", image: digitalImg, productCount: 12 },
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
