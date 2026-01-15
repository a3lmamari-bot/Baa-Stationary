import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar";

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

export const translations: Translations = {
  // Header
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.shop": { en: "Shop", ar: "المتجر" },
  "nav.categories": { en: "Categories", ar: "الفئات" },
  "nav.about": { en: "About", ar: "من نحن" },
  "nav.contact": { en: "Contact", ar: "اتصل بنا" },
  "nav.cart": { en: "Cart", ar: "السلة" },
  "nav.search": { en: "Search products...", ar: "ابحث عن المنتجات..." },
  
  // Hero
  "hero.slogan": { 
    en: "Not just stationery. A lifestyle that inspires", 
    ar: "ليست مجرد قرطاسية، بل أسلوب حياة مُلهم" 
  },
  "hero.shopNow": { en: "Shop Now", ar: "تسوق الآن" },
  "hero.explore": { en: "Explore Collection", ar: "استكشف المجموعة" },
  
  // Products
  "products.featured": { en: "Featured Products", ar: "منتجات مميزة" },
  "products.trending": { en: "Trending Now", ar: "الأكثر رواجاً" },
  "products.all": { en: "All Products", ar: "جميع المنتجات" },
  "products.addToCart": { en: "Add to Cart", ar: "أضف للسلة" },
  "products.outOfStock": { en: "Out of Stock", ar: "غير متوفر" },
  "products.inStock": { en: "In Stock", ar: "متوفر" },
  "products.digital": { en: "Digital Product", ar: "منتج رقمي" },
  "products.weight": { en: "Weight", ar: "الوزن" },
  "products.color": { en: "Color", ar: "اللون" },
  "products.selectColor": { en: "Select Color", ar: "اختر اللون" },
  "products.quantity": { en: "Quantity", ar: "الكمية" },
  "products.description": { en: "Description", ar: "الوصف" },
  "products.reviews": { en: "Reviews", ar: "التقييمات" },
  "products.noReviews": { en: "No reviews yet", ar: "لا توجد تقييمات بعد" },
  "products.writeReview": { en: "Write a Review", ar: "اكتب تقييم" },
  
  // Categories
  "categories.notebooks": { en: "Notebooks", ar: "دفاتر" },
  "categories.pens": { en: "Pens & Pencils", ar: "أقلام" },
  "categories.planners": { en: "Planners", ar: "مخططات" },
  "categories.artSupplies": { en: "Art Supplies", ar: "أدوات فنية" },
  "categories.office": { en: "Office Supplies", ar: "مستلزمات مكتبية" },
  "categories.digital": { en: "Digital Products", ar: "منتجات رقمية" },
  
  // Cart
  "cart.title": { en: "Shopping Cart", ar: "سلة التسوق" },
  "cart.empty": { en: "Your cart is empty", ar: "سلتك فارغة" },
  "cart.continueShopping": { en: "Continue Shopping", ar: "متابعة التسوق" },
  "cart.subtotal": { en: "Subtotal", ar: "المجموع الفرعي" },
  "cart.shipping": { en: "Shipping", ar: "الشحن" },
  "cart.total": { en: "Total", ar: "المجموع" },
  "cart.checkout": { en: "Proceed to Checkout", ar: "إتمام الشراء" },
  "cart.remove": { en: "Remove", ar: "حذف" },
  "cart.update": { en: "Update", ar: "تحديث" },
  
  // Checkout
  "checkout.title": { en: "Checkout", ar: "إتمام الطلب" },
  "checkout.email": { en: "Email Address", ar: "البريد الإلكتروني" },
  "checkout.name": { en: "Full Name", ar: "الاسم الكامل" },
  "checkout.phone": { en: "Phone Number", ar: "رقم الهاتف" },
  "checkout.country": { en: "Country", ar: "البلد" },
  "checkout.address": { en: "Address", ar: "العنوان" },
  "checkout.city": { en: "City", ar: "المدينة" },
  "checkout.zip": { en: "ZIP/Postal Code", ar: "الرمز البريدي" },
  "checkout.note": { en: "Order Note (Optional)", ar: "ملاحظة الطلب (اختياري)" },
  "checkout.notePlaceholder": { en: "Add any special instructions...", ar: "أضف أي تعليمات خاصة..." },
  "checkout.shippingInfo": { en: "Shipping Information", ar: "معلومات الشحن" },
  "checkout.orderSummary": { en: "Order Summary", ar: "ملخص الطلب" },
  "checkout.placeOrder": { en: "Place Order", ar: "تأكيد الطلب" },
  "checkout.processing": { en: "Processing...", ar: "جاري المعالجة..." },
  "checkout.estimatedShipping": { en: "Estimated shipping based on weight", ar: "تكلفة الشحن المقدرة حسب الوزن" },
  
  // Reviews
  "reviews.title": { en: "Customer Reviews", ar: "تقييمات العملاء" },
  "reviews.rating": { en: "Rating", ar: "التقييم" },
  "reviews.yourReview": { en: "Your Review", ar: "تقييمك" },
  "reviews.submit": { en: "Submit Review", ar: "إرسال التقييم" },
  "reviews.verified": { en: "Verified Purchase", ar: "مشتري موثق" },
  
  // Footer
  "footer.copyright": { en: "All rights reserved", ar: "جميع الحقوق محفوظة" },
  "footer.quickLinks": { en: "Quick Links", ar: "روابط سريعة" },
  "footer.support": { en: "Support", ar: "الدعم" },
  "footer.followUs": { en: "Follow Us", ar: "تابعنا" },
  "footer.newsletter": { en: "Newsletter", ar: "النشرة الإخبارية" },
  "footer.newsletterDesc": { en: "Subscribe for exclusive deals", ar: "اشترك للحصول على عروض حصرية" },
  "footer.subscribe": { en: "Subscribe", ar: "اشتراك" },
  "footer.privacyPolicy": { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  "footer.terms": { en: "Terms & Conditions", ar: "الشروط والأحكام" },
  "footer.shipping": { en: "Shipping Policy", ar: "سياسة الشحن" },
  "footer.returns": { en: "Returns", ar: "الإرجاع" },
  
  // Auth
  "auth.register": { en: "Register", ar: "تسجيل" },
  "auth.login": { en: "Login", ar: "دخول" },
  "auth.emailRequired": { en: "Email is required to continue", ar: "البريد الإلكتروني مطلوب للمتابعة" },
  "auth.enterEmail": { en: "Enter your email", ar: "أدخل بريدك الإلكتروني" },
  "auth.continue": { en: "Continue", ar: "متابعة" },
  
  // General
  "general.loading": { en: "Loading...", ar: "جاري التحميل..." },
  "general.error": { en: "Something went wrong", ar: "حدث خطأ ما" },
  "general.retry": { en: "Try Again", ar: "حاول مجدداً" },
  "general.currency": { en: "Currency", ar: "العملة" },
  "general.language": { en: "Language", ar: "اللغة" },
  "general.kg": { en: "kg", ar: "كجم" },
  
  // Value Props
  "value.worldwide": { en: "Worldwide Shipping", ar: "شحن دولي" },
  "value.worldwideDesc": { en: "Delivering to 70+ countries", ar: "نوصل إلى أكثر من 70 دولة" },
  "value.quality": { en: "Premium Quality", ar: "جودة عالية" },
  "value.qualityDesc": { en: "Curated stationery selection", ar: "تشكيلة قرطاسية مختارة" },
  "value.secure": { en: "Secure Payments", ar: "دفع آمن" },
  "value.secureDesc": { en: "Visa, Mastercard & PayPal", ar: "فيزا، ماستركارد وباي بال" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language");
      return (saved as Language) || "en";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Missing translation: ${key}`);
      return key;
    }
    return translation[language];
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
