import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { RotateCcw, Check, X, Banknote } from "lucide-react";

export default function Returns() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const introAr = "نحرص في متجر باء على رضاكم، لذا نوضح سياسة الاسترجاع كالتالي:";
  const introEn = "At Baa Store, we care about your satisfaction. Here is our return policy:";

  const acceptedAr = [
    "وجود عيب مصنعي أو تلف واضح في المنتج.",
    "وصول منتج مختلف عن المطلوب.",
  ];

  const acceptedEn = [
    "Manufacturing defect or visible damage to the product.",
    "Receiving a product different from what was ordered.",
  ];

  const conditionsAr = [
    "التواصل معنا خلال 48 ساعة من استلام الطلب.",
    "إرجاع المنتج بحالته الأصلية، غير مستخدم، وبغلافه الأصلي.",
  ];

  const conditionsEn = [
    "Contact us within 48 hours of receiving the order.",
    "Return the product in its original condition, unused, and in its original packaging.",
  ];

  const notAcceptedAr = [
    "المنتجات المستخدمة أو المتضررة بسبب سوء الاستخدام.",
    "المنتجات المخفضة أو العروض الخاصة (إلا في حال وجود عيب).",
    "التأخير في الإبلاغ بعد المدة المحددة.",
  ];

  const notAcceptedEn = [
    "Products that have been used or damaged due to misuse.",
    "Discounted products or special offers (unless defective).",
    "Delayed reporting after the specified period.",
  ];

  const processAr = [
    "في حال ثبوت الخطأ من المتجر، يتم تعويض العميل أو استبدال المنتج دون أي رسوم إضافية.",
    "في حال رغبة العميل بالاستبدال لسبب شخصي، يتحمل رسوم الشحن.",
  ];

  const processEn = [
    "If the error is proven to be from the store, the customer will be compensated or the product replaced at no additional cost.",
    "If the customer wishes to exchange for personal reasons, they bear the shipping costs.",
  ];

  const accepted = isRTL ? acceptedAr : acceptedEn;
  const conditions = isRTL ? conditionsAr : conditionsEn;
  const notAccepted = isRTL ? notAcceptedAr : notAcceptedEn;
  const process = isRTL ? processAr : processEn;
  const intro = isRTL ? introAr : introEn;

  return (
    <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <RotateCcw className="h-6 w-6 text-primary" />
            {isRTL ? "سياسة الاسترجاع والاستبدال" : "Return & Exchange Policy"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">{intro}</p>

          <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-green-700 dark:text-green-400">
              <Check className="h-5 w-5" />
              {isRTL ? "يُقبل الاسترجاع أو الاستبدال في الحالات التالية:" : "Returns/Exchanges are accepted in these cases:"}
            </h3>
            <ul className="space-y-2">
              {accepted.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-green-600 dark:text-green-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-lg mb-3 text-blue-700 dark:text-blue-400">
              {isRTL ? "📌 يشترط:" : "📌 Conditions:"}
            </h3>
            <ul className="space-y-2">
              {conditions.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-blue-600 dark:text-blue-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-red-700 dark:text-red-400">
              <X className="h-5 w-5" />
              {isRTL ? "لا يُقبل الاسترجاع أو الاستبدال في الحالات التالية:" : "Returns/Exchanges are NOT accepted in these cases:"}
            </h3>
            <ul className="space-y-2">
              {notAccepted.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-red-600 dark:text-red-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <Banknote className="h-5 w-5" />
              {isRTL ? "آلية الاسترجاع:" : "Return Process:"}
            </h3>
            <ul className="space-y-2">
              {process.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-amber-600 dark:text-amber-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
