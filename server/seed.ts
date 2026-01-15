import { db } from "./db";
import { products, categories, reviews, shippingRates, currencies } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed Categories
  const categoryData = [
    { nameEn: "Notebooks", nameAr: "دفاتر", slug: "notebooks", descriptionEn: "Premium quality notebooks", descriptionAr: "دفاتر بجودة عالية" },
    { nameEn: "Pens & Pencils", nameAr: "أقلام", slug: "pens", descriptionEn: "Fine writing instruments", descriptionAr: "أدوات كتابة فاخرة" },
    { nameEn: "Planners", nameAr: "مخططات", slug: "planners", descriptionEn: "Stay organized", descriptionAr: "حافظ على تنظيمك" },
    { nameEn: "Art Supplies", nameAr: "أدوات فنية", slug: "art-supplies", descriptionEn: "Unleash your creativity", descriptionAr: "أطلق إبداعك" },
    { nameEn: "Office Supplies", nameAr: "مستلزمات مكتبية", slug: "office", descriptionEn: "Essential office items", descriptionAr: "مستلزمات مكتبية أساسية" },
    { nameEn: "Digital Products", nameAr: "منتجات رقمية", slug: "digital", descriptionEn: "Instant download templates", descriptionAr: "قوالب للتحميل الفوري" },
  ];

  for (const cat of categoryData) {
    await db.insert(categories).values(cat).onConflictDoNothing();
  }

  // Seed Products
  const productData = [
    {
      nameEn: "Premium Leather Journal",
      nameAr: "دفتر جلد فاخر",
      descriptionEn: "Handcrafted leather journal with 200 pages of cream-colored paper. Perfect for journaling, sketching, or note-taking.",
      descriptionAr: "دفتر جلد مصنوع يدوياً مع 200 صفحة من الورق الكريمي. مثالي للتدوين أو الرسم أو كتابة الملاحظات.",
      price: "45.00",
      category: "notebooks",
      colors: ["#8B4513", "#2F4F4F", "#8B0000"],
      images: ["/attached_assets/stock_images/colorful_notebooks_j_9a4c85bf.jpg"],
      weight: "0.5",
      inStock: true,
      featured: true,
    },
    {
      nameEn: "Minimalist Weekly Planner",
      nameAr: "مخطط أسبوعي بسيط",
      descriptionEn: "Clean, minimal design weekly planner to help you stay organized. 52 weeks of planning space.",
      descriptionAr: "مخطط أسبوعي بتصميم بسيط وأنيق لمساعدتك على البقاء منظماً. 52 أسبوعاً من مساحة التخطيط.",
      price: "28.00",
      category: "planners",
      colors: ["#FFFFFF", "#FFB6C1", "#ADD8E6"],
      images: ["/attached_assets/stock_images/planner_journal_diar_79a51bda.jpg"],
      weight: "0.4",
      inStock: true,
      featured: true,
    },
    {
      nameEn: "Artist Marker Set - 24 Colors",
      nameAr: "مجموعة أقلام فنية - 24 لون",
      descriptionEn: "Professional-grade alcohol markers with dual tips. Perfect for illustrations, manga, and design work.",
      descriptionAr: "أقلام ماركر كحولية احترافية برأسين. مثالية للرسوم التوضيحية والمانغا وأعمال التصميم.",
      price: "65.00",
      category: "art-supplies",
      images: ["/attached_assets/stock_images/art_supplies_markers_b8c05187.jpg"],
      weight: "0.8",
      inStock: true,
      featured: true,
    },
    {
      nameEn: "Fountain Pen - Rose Gold",
      nameAr: "قلم حبر - ذهبي وردي",
      descriptionEn: "Elegant rose gold fountain pen with smooth ink flow. Includes converter for bottled ink.",
      descriptionAr: "قلم حبر أنيق بلون ذهبي وردي مع تدفق حبر سلس. يتضمن محول للحبر المعبأ.",
      price: "85.00",
      category: "pens",
      colors: ["#B76E79", "#FFD700", "#C0C0C0"],
      images: ["/attached_assets/stock_images/premium_pens_pencils_68590017.jpg"],
      weight: "0.1",
      inStock: true,
      featured: false,
    },
    {
      nameEn: "Desk Organizer Set",
      nameAr: "مجموعة منظم المكتب",
      descriptionEn: "Bamboo desk organizer with compartments for pens, cards, and accessories. Keeps your workspace tidy.",
      descriptionAr: "منظم مكتب من الخيزران مع حجرات للأقلام والبطاقات والإكسسوارات. يحافظ على ترتيب مساحة عملك.",
      price: "35.00",
      category: "office",
      images: ["/attached_assets/stock_images/desk_office_workspac_1801a1b8.jpg"],
      weight: "0.6",
      inStock: true,
      featured: false,
    },
    {
      nameEn: "Digital Planner Template",
      nameAr: "قالب مخطط رقمي",
      descriptionEn: "Comprehensive digital planner for iPad and tablets. Compatible with GoodNotes and Notability.",
      descriptionAr: "مخطط رقمي شامل للآيباد والأجهزة اللوحية. متوافق مع GoodNotes و Notability.",
      price: "15.00",
      category: "digital",
      images: ["/attached_assets/stock_images/planner_journal_diar_2664e774.jpg"],
      isDigital: true,
      inStock: true,
      featured: true,
    },
    {
      nameEn: "Watercolor Sketchbook",
      nameAr: "دفتر رسم ألوان مائية",
      descriptionEn: "Heavy-weight paper sketchbook designed for watercolor and mixed media. 40 pages of 300gsm paper.",
      descriptionAr: "دفتر رسم بورق ثقيل مصمم للألوان المائية والوسائط المتعددة. 40 صفحة من ورق 300 جرام.",
      price: "32.00",
      category: "notebooks",
      images: ["/attached_assets/stock_images/colorful_notebooks_j_8992d435.jpg"],
      weight: "0.7",
      inStock: true,
      featured: false,
    },
    {
      nameEn: "Calligraphy Brush Pen Set",
      nameAr: "مجموعة أقلام فرشاة الخط",
      descriptionEn: "Set of 12 brush pens in various colors. Flexible brush tip for beautiful lettering.",
      descriptionAr: "مجموعة من 12 قلم فرشاة بألوان متنوعة. رأس فرشاة مرن للكتابة الجميلة.",
      price: "24.00",
      category: "pens",
      images: ["/attached_assets/stock_images/art_supplies_markers_95fece60.jpg"],
      weight: "0.3",
      inStock: true,
      featured: false,
    },
  ];

  for (const prod of productData) {
    await db.insert(products).values(prod).onConflictDoNothing();
  }

  // Seed Shipping Rates
  const shippingData = [
    { countryCode: "SA", countryNameEn: "Saudi Arabia", countryNameAr: "السعودية", baseRate: "5.00", perKgRate: "2.00" },
    { countryCode: "AE", countryNameEn: "United Arab Emirates", countryNameAr: "الإمارات", baseRate: "5.00", perKgRate: "2.00" },
    { countryCode: "KW", countryNameEn: "Kuwait", countryNameAr: "الكويت", baseRate: "6.00", perKgRate: "2.50" },
    { countryCode: "BH", countryNameEn: "Bahrain", countryNameAr: "البحرين", baseRate: "6.00", perKgRate: "2.50" },
    { countryCode: "QA", countryNameEn: "Qatar", countryNameAr: "قطر", baseRate: "6.00", perKgRate: "2.50" },
    { countryCode: "OM", countryNameEn: "Oman", countryNameAr: "عمان", baseRate: "6.00", perKgRate: "2.50" },
    { countryCode: "EG", countryNameEn: "Egypt", countryNameAr: "مصر", baseRate: "8.00", perKgRate: "3.00" },
    { countryCode: "JO", countryNameEn: "Jordan", countryNameAr: "الأردن", baseRate: "8.00", perKgRate: "3.00" },
    { countryCode: "US", countryNameEn: "United States", countryNameAr: "الولايات المتحدة", baseRate: "15.00", perKgRate: "5.00" },
    { countryCode: "GB", countryNameEn: "United Kingdom", countryNameAr: "المملكة المتحدة", baseRate: "15.00", perKgRate: "5.00" },
  ];

  for (const rate of shippingData) {
    await db.insert(shippingRates).values(rate).onConflictDoNothing();
  }

  // Seed Currencies
  const currencyData = [
    { code: "USD", nameEn: "US Dollar", nameAr: "دولار أمريكي", symbol: "$", exchangeRate: "1.000000" },
    { code: "SAR", nameEn: "Saudi Riyal", nameAr: "ريال سعودي", symbol: "﷼", exchangeRate: "3.750000" },
    { code: "AED", nameEn: "UAE Dirham", nameAr: "درهم إماراتي", symbol: "د.إ", exchangeRate: "3.670000" },
    { code: "KWD", nameEn: "Kuwaiti Dinar", nameAr: "دينار كويتي", symbol: "د.ك", exchangeRate: "0.310000" },
    { code: "EUR", nameEn: "Euro", nameAr: "يورو", symbol: "€", exchangeRate: "0.920000" },
    { code: "GBP", nameEn: "British Pound", nameAr: "جنيه إسترليني", symbol: "£", exchangeRate: "0.790000" },
  ];

  for (const curr of currencyData) {
    await db.insert(currencies).values(curr).onConflictDoNothing();
  }

  // Seed some sample reviews
  const allProducts = await db.select().from(products);
  
  const reviewData = [
    { customerName: "Sarah M.", rating: 5, comment: "Absolutely love this journal! The leather quality is amazing." },
    { customerName: "أحمد ك.", rating: 5, comment: "جودة ممتازة وشحن سريع" },
    { customerName: "Emily R.", rating: 4, comment: "Great planner, helps me stay organized. Would love more color options." },
    { customerName: "محمد س.", rating: 5, comment: "منتج رائع، سأشتري المزيد بالتأكيد" },
    { customerName: "Jessica L.", rating: 5, comment: "These markers are professional quality. Colors are vibrant!" },
    { customerName: "نورة ع.", rating: 4, comment: "أقلام ممتازة للخط العربي" },
  ];

  if (allProducts.length > 0) {
    for (let i = 0; i < Math.min(reviewData.length, allProducts.length * 2); i++) {
      const productIndex = i % allProducts.length;
      await db.insert(reviews).values({
        productId: allProducts[productIndex].id,
        customerName: reviewData[i % reviewData.length].customerName,
        rating: reviewData[i % reviewData.length].rating,
        comment: reviewData[i % reviewData.length].comment,
        approved: true,
      }).onConflictDoNothing();
    }
  }

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
