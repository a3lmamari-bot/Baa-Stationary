import { useLanguage } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, FileText, Lock, Users, Cookie, UserCheck, RefreshCw } from "lucide-react";

export default function Privacy() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl" dir={isRTL ? "rtl" : "ltr"}>
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl">
            {isRTL ? "سياسة الخصوصية" : "Privacy Policy"}
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            {isRTL 
              ? "نحن في قرطاسية باء نحترم خصوصية عملائنا ونلتزم بحماية بياناتهم الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية المعلومات عند استخدامك لموقعنا."
              : "At Baa Stationary, we respect our customers' privacy and are committed to protecting their personal data. This policy explains how we collect, use, and protect information when you use our website."}
          </p>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Section 1: Information We Collect */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "المعلومات التي نقوم بجمعها" : "Information We Collect"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL ? "قد نقوم بجمع المعلومات التالية:" : "We may collect the following information:"}
            </p>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "الاسم" : "Name"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "رقم الهاتف" : "Phone number"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "البريد الإلكتروني" : "Email address"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "عنوان الشحن" : "Shipping address"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "معلومات الطلبات والمشتريات" : "Order and purchase information"}
              </li>
            </ul>
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-sm font-medium text-accent-foreground">
                {isRTL 
                  ? "❗ لا نقوم بحفظ أو تخزين بيانات بطاقات الدفع، حيث تتم عمليات الدفع عبر بوابات دفع آمنة ومعتمدة."
                  : "We do NOT store or save payment card data. All payments are processed through secure and certified payment gateways."}
              </p>
            </div>
          </section>

          <Separator />

          {/* Section 2: How We Use Information */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "كيفية استخدام المعلومات" : "How We Use Information"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL ? "نستخدم معلوماتك من أجل:" : "We use your information to:"}
            </p>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "معالجة الطلبات وتنفيذ الشحن" : "Process orders and fulfill shipping"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "التواصل معك بخصوص الطلب أو أي استفسار" : "Contact you regarding your order or inquiries"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "تحسين تجربة المستخدم في الموقع" : "Improve user experience on the website"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "إرسال عروض أو تحديثات (في حال موافقتك)" : "Send offers or updates (with your consent)"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 3: Information Protection */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "حماية المعلومات" : "Information Protection"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? "نلتزم باتخاذ جميع الإجراءات التقنية والإدارية المناسبة لحماية بياناتك من الوصول غير المصرح به أو التعديل أو الإفشاء."
                : "We are committed to taking all appropriate technical and administrative measures to protect your data from unauthorized access, modification, or disclosure."}
            </p>
          </section>

          <Separator />

          {/* Section 4: Information Sharing */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "مشاركة المعلومات" : "Information Sharing"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? "لا نقوم ببيع أو تأجير بياناتك لأي طرف ثالث، وقد تتم مشاركة المعلومات فقط مع:"
                : "We do not sell or rent your data to any third party. Information may only be shared with:"}
            </p>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "شركات الشحن" : "Shipping companies"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "بوابات الدفع" : "Payment gateways"}
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              {isRTL 
                ? "وذلك فقط بالقدر اللازم لإتمام الطلب."
                : "This is only to the extent necessary to complete your order."}
            </p>
          </section>

          <Separator />

          {/* Section 5: Cookies */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Cookie className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "ملفات تعريف الارتباط (Cookies)" : "Cookies"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? "قد يستخدم موقعنا ملفات تعريف الارتباط لتحسين الأداء وتجربة التصفح، ويمكنك تعطيلها من إعدادات المتصفح إن رغبت."
                : "Our website may use cookies to improve performance and browsing experience. You can disable them from your browser settings if you wish."}
            </p>
          </section>

          <Separator />

          {/* Section 6: User Rights */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <UserCheck className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "حقوق المستخدم" : "User Rights"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL ? "يحق لك:" : "You have the right to:"}
            </p>
            <ul className={`space-y-2 ${isRTL ? "pr-6" : "pl-6"}`}>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "طلب الاطلاع على بياناتك" : "Request access to your data"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "طلب تعديل أو حذف بياناتك" : "Request modification or deletion of your data"}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {isRTL ? "إلغاء الاشتراك من الرسائل التسويقية" : "Unsubscribe from marketing messages"}
              </li>
            </ul>
          </section>

          <Separator />

          {/* Section 7: Policy Changes */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <RefreshCw className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">
                {isRTL ? "التعديلات على سياسة الخصوصية" : "Privacy Policy Changes"}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? "نحتفظ بحق تعديل هذه السياسة في أي وقت، وسيتم نشر التحديثات على هذه الصفحة."
                : "We reserve the right to modify this policy at any time, and updates will be posted on this page."}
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
