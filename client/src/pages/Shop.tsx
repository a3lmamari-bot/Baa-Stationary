import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearch } from "wouter";
import { Filter, SortAsc, Grid3X3, LayoutGrid, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/lib/i18n";
import type { Product } from "@shared/schema";

const categories = [
  { slug: "notebooks", nameEn: "Notebooks", nameAr: "دفاتر" },
  { slug: "pens", nameEn: "Pens & Pencils", nameAr: "أقلام" },
  { slug: "planners", nameEn: "Planners", nameAr: "مخططات" },
  { slug: "art-supplies", nameEn: "Art Supplies", nameAr: "أدوات فنية" },
  { slug: "office", nameEn: "Office Supplies", nameAr: "مستلزمات مكتبية" },
  { slug: "digital", nameEn: "Digital Products", nameAr: "منتجات رقمية" },
];

export default function Shop() {
  const { t, language } = useLanguage();
  const searchParams = useSearch();
  const urlParams = new URLSearchParams(searchParams);
  const categoryFromUrl = urlParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryFromUrl ? [categoryFromUrl] : []
  );
  const [sortBy, setSortBy] = useState("newest");
  const [gridSize, setGridSize] = useState<3 | 4>(4);
  const [filterOpen, setFilterOpen] = useState(false);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(query) ||
          p.nameAr.toLowerCase().includes(query) ||
          p.descriptionEn?.toLowerCase().includes(query) ||
          p.descriptionAr?.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "name":
        filtered.sort((a, b) =>
          language === "ar"
            ? a.nameAr.localeCompare(b.nameAr)
            : a.nameEn.localeCompare(b.nameEn)
        );
        break;
      case "newest":
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        );
    }

    return filtered;
  }, [products, searchQuery, selectedCategories, sortBy, language]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug)
        ? prev.filter((c) => c !== slug)
        : [...prev, slug]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSearchQuery("");
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">{t("nav.categories")}</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.slug}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={selectedCategories.includes(cat.slug)}
                onCheckedChange={() => toggleCategory(cat.slug)}
                data-testid={`checkbox-category-${cat.slug}`}
              />
              <span className="text-sm">
                {language === "ar" ? cat.nameAr : cat.nameEn}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-3xl font-bold">{t("products.all")}</h1>

        {/* Search and Controls */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[200px] max-w-md">
            <Input
              type="search"
              placeholder={t("nav.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-shop-search"
            />
          </div>

          {/* Mobile Filter Button */}
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden gap-2">
                <Filter className="h-4 w-4" />
                {language === "ar" ? "تصفية" : "Filter"}
              </Button>
            </SheetTrigger>
            <SheetContent side={language === "ar" ? "right" : "left"}>
              <SheetHeader>
                <SheetTitle>{language === "ar" ? "تصفية" : "Filters"}</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]" data-testid="select-sort">
              <SortAsc className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">
                {language === "ar" ? "الأحدث" : "Newest"}
              </SelectItem>
              <SelectItem value="price-low">
                {language === "ar" ? "السعر: من الأقل" : "Price: Low to High"}
              </SelectItem>
              <SelectItem value="price-high">
                {language === "ar" ? "السعر: من الأعلى" : "Price: High to Low"}
              </SelectItem>
              <SelectItem value="name">
                {language === "ar" ? "الاسم" : "Name"}
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Grid Size Toggle */}
          <div className="hidden md:flex items-center gap-1">
            <Button
              variant={gridSize === 3 ? "default" : "ghost"}
              size="icon"
              onClick={() => setGridSize(3)}
              data-testid="button-grid-3"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={gridSize === 4 ? "default" : "ghost"}
              size="icon"
              onClick={() => setGridSize(4)}
              data-testid="button-grid-4"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Active Filters */}
        {selectedCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {selectedCategories.map((slug) => {
              const cat = categories.find((c) => c.slug === slug);
              return (
                <Badge
                  key={slug}
                  variant="secondary"
                  className="gap-1 cursor-pointer"
                  onClick={() => toggleCategory(slug)}
                >
                  {language === "ar" ? cat?.nameAr : cat?.nameEn}
                  <X className="h-3 w-3" />
                </Badge>
              );
            })}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground"
            >
              {language === "ar" ? "مسح الكل" : "Clear all"}
            </Button>
          </div>
        )}
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <FilterContent />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div
              className={`grid gap-6 ${
                gridSize === 3
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[3/4] w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div
              className={`grid gap-6 ${
                gridSize === 3
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                {language === "ar"
                  ? "لم يتم العثور على منتجات"
                  : "No products found"}
              </p>
              <Button onClick={clearFilters}>
                {language === "ar" ? "مسح التصفية" : "Clear filters"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
