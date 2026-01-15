import { useLanguage } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  ScrollText, 
  Globe, 
  Package, 
  CreditCard, 
  Truck, 
  RefreshCw, 
  Copyright, 
  AlertTriangle,
  Scale
} from "lucide-react";

export default function Terms() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl" dir={isRTL ? "rtl" : "ltr"}>
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <ScrollText className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl">
            {isRTL ? "الشروط والأحكام" : "Terms and Conditions"}
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            {isRTL 
              ? "باستخدامك لموقع قرطاسية باء فإنك توافق على الشروط والأحكام التالية:"
              : "By using Baa Stationary website, you agree to the following terms and conditions:"}
          </p>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Section 1: Website Usage */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "استخدام الموقع" : "Website Usage"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يجب استخدام الموقع لأغراض مشروعة فقط" 
                  : "The website must be used for legitimate purposes only"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يمنع إساءة استخدام الموقع أو محاولة اختراقه" 
                  : "Misuse of the website or attempting to hack it is prohibited"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 2: Products */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "المنتجات" : "Products"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "جميع المنتجات المعروضة هي أدوات قرطاسية (دفاتر، نوتات، أدوات مكتبية وغيرها)" 
                  : "All products displayed are stationery items (notebooks, notes, office supplies, etc.)"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "قد تختلف الألوان أو التفاصيل البسيطة للمنتج عن الصور المعروضة" 
                  : "Colors or minor details of the product may differ from the displayed images"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 3: Prices and Payment */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "الأسعار والدفع" : "Prices and Payment"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "جميع الأسعار معروضة بالعملة المحلية" 
                  : "All prices are displayed in local currency"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "نحتفظ بحق تعديل الأسعار دون إشعار مسبق" 
                  : "We reserve the right to modify prices without prior notice"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "تتم عمليات الدفع عبر بوابات دفع إلكترونية آمنة" 
                  : "Payments are processed through secure electronic payment gateways"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 4: Shipping and Delivery */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "الشحن والتوصيل" : "Shipping and Delivery"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يتم شحن الطلبات خلال المدة الموضحة في سياسة الشحن" 
                  : "Orders are shipped within the period specified in the shipping policy"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "لا نتحمل المسؤولية عن التأخير الناتج عن شركات الشحن" 
                  : "We are not responsible for delays caused by shipping companies"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 5: Returns and Exchange */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <RefreshCw className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "الاستبدال والاسترجاع" : "Returns and Exchange"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يخضع الاسترجاع والاستبدال لسياسة الاسترجاع المعلنة في الموقع" 
                  : "Returns and exchanges are subject to the return policy stated on the website"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يشترط أن يكون المنتج بحالته الأصلية وغير مستخدم" 
                  : "The product must be in its original condition and unused"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 6: Intellectual Property */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Copyright className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "الملكية الفكرية" : "Intellectual Property"}
              </h2>
            </div>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "جميع المحتويات (النصوص، الصور، التصاميم) مملوكة لقرطاسية باء" 
                  : "All content (texts, images, designs) is owned by Baa Stationary"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "يمنع النسخ أو الاستخدام دون إذن مسبق" 
                  : "Copying or use without prior permission is prohibited"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 7: Limitation of Liability */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "تحديد المسؤولية" : "Limitation of Liability"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL ? "لا يتحمل الموقع أي مسؤولية عن:" : "The website is not responsible for:"}
            </p>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "الأضرار الناتجة عن سوء استخدام المنتجات" 
                  : "Damages resulting from misuse of products"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL 
                  ? "الأعطال التقنية الخارجة عن السيطرة" 
                  : "Technical failures beyond our control"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 8: Applicable Law */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Scale className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "القانون المعمول به" : "Applicable Law"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? "تخضع هذه الشروط والأحكام لقوانين سلطنة عُمان."
                : "These terms and conditions are governed by the laws of the Sultanate of Oman."}
            </p>
          </section>

          {/* Contact Section */}
          <div className="mt-8 p-6 bg-muted/50 rounded-lg text-center">
            <h3 className="font-semibold mb-2">
              {isRTL ? "هل لديك أسئلة؟" : "Have Questions?"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {isRTL 
                ? "تواصل معنا عبر البريد الإلكتروني أو الهاتف"
                : "Contact us via email or phone"}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm">
              <a href="mailto:b3sho1111@gmail.com" className="text-primary hover:underline">
                b3sho1111@gmail.com
              </a>
              <span className="hidden sm:inline text-muted-foreground">|</span>
              <a href="tel:+96877277934" className="text-primary hover:underline" dir="ltr">
                +968 77277934
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
