import { Link } from "wouter";
import { Instagram, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/i18n";
import logoColor from "@assets/IMG_9323_1768460557880.PNG";

export function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();
  const isRTL = language === "ar";

  return (
    <footer className="bg-card border-t mt-auto" dir={isRTL ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img src={logoColor} alt="Baa Stationary" className="h-12 w-12 object-contain" />
              <div className="flex flex-col">
                <span className="font-bold text-lg text-primary">
                  {language === "ar" ? "قرطاسية باء" : "Baa Stationary"}
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("hero.slogan")}
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/baastationary"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate p-2 rounded-md bg-muted"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@baastationary.com"
                className="hover-elevate p-2 rounded-md bg-muted"
                data-testid="link-email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("footer.quickLinks")}</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("nav.home")}
              </Link>
              <Link href="/shop" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("nav.shop")}
              </Link>
              <Link href="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("nav.categories")}
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("footer.support")}</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/shipping" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("footer.shipping")}
              </Link>
              <Link href="/returns" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("footer.returns")}
              </Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("footer.privacyPolicy")}
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t("footer.terms")}
              </Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("footer.newsletter")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("footer.newsletterDesc")}
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder={t("checkout.email")}
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button data-testid="button-subscribe">
                {t("footer.subscribe")}
              </Button>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span dir="ltr">+966 50 123 4567</span>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground ${isRTL ? "sm:flex-row-reverse" : ""}`}>
          <p>
            © {currentYear} {language === "ar" ? "قرطاسية باء" : "Baa Stationary"}. {t("footer.copyright")}.
          </p>
          <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {t("footer.privacyPolicy")}
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
