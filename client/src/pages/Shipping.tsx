import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { Truck } from "lucide-react";

export default function Shipping() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const policyAr = [
    "يتم تجهيز الطلبات خلال 1–3 أيام عمل من تاريخ تأكيد الطلب.",
    "يتم الشحن داخل السلطنة عبر شركات شحن معتمدة.",
    "مدة التوصيل المتوقعة تتراوح بين 2–5 أيام عمل حسب موقع العميل.",
    "رسوم الشحن تُحدد عند إتمام الطلب وتظهر للعميل قبل الدفع.",
    "متجر قرطاسية باء غير مسؤول عن أي تأخير ناتج عن شركة الشحن أو ظروف خارجة عن الإرادة.",
    "يرجى التأكد من صحة بيانات العنوان ورقم التواصل، وفي حال وجود خطأ يتحمل العميل أي تكاليف إضافية لإعادة الشحن.",
  ];

  const internationalAr = [
    "تختلف رسوم الشحن الدولي ومدة التوصيل حسب الدولة وشركة الشحن، ويتم احتسابها حسب وزن الشحنة ويجب إتمامها قبل الشحن.",
    "قد تخضع الشحنات الدولية لرسوم جمركية أو ضرائب تفرضها دولة الاستلام، ويتحملها العميل بشكل كامل.",
    "متجر باء غير مسؤول عن أي تأخير ناتج عن إجراءات الجمارك أو الجهات الرسمية في بلد الاستلام.",
    "في حال تعذر استلام الشحنة أو إرجاعها بسبب عدم دفع الرسوم الجمركية، لا يحق للعميل المطالبة باسترجاع قيمة الطلب.",
  ];

  const policyEn = [
    "Orders are processed within 1-3 business days from order confirmation.",
    "Shipping within Oman is done through certified shipping companies.",
    "Expected delivery time ranges between 2-5 business days depending on customer location.",
    "Shipping fees are determined at checkout and displayed to the customer before payment.",
    "Baa Stationery is not responsible for any delays caused by the shipping company or circumstances beyond our control.",
    "Please ensure the accuracy of address details and contact number. In case of errors, the customer bears any additional costs for re-shipping.",
  ];

  const internationalEn = [
    "International shipping fees and delivery times vary by country and shipping company, calculated based on shipment weight and must be completed before shipping.",
    "International shipments may be subject to customs duties or taxes imposed by the receiving country, which are fully borne by the customer.",
    "Baa Store is not responsible for any delays resulting from customs procedures or official authorities in the receiving country.",
    "If the shipment cannot be received or is returned due to non-payment of customs fees, the customer is not entitled to claim a refund for the order value.",
  ];

  const policy = isRTL ? policyAr : policyEn;
  const international = isRTL ? internationalAr : internationalEn;

  return (
    <div className="container mx-auto py-8 px-4" dir={isRTL ? "rtl" : "ltr"}>
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Truck className="h-6 w-6 text-primary" />
            {isRTL ? "سياسة الشحن" : "Shipping Policy"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-4">
              {isRTL ? "الشحن المحلي (سلطنة عُمان)" : "Local Shipping (Oman)"}
            </h3>
            <ul className="space-y-3">
              {policy.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-primary font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold text-lg mb-4">
              {isRTL ? "الشحن الدولي" : "International Shipping"}
            </h3>
            <ul className="space-y-3">
              {international.map((item, index) => (
                <li key={index} className="flex gap-2 text-muted-foreground">
                  <span className="text-primary font-bold">•</span>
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
