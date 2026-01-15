import { Truck, Award, Headphones } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function ValueProps() {
  const { t } = useLanguage();

  const props = [
    {
      icon: Truck,
      title: t("value.freeShipping"),
      description: t("value.freeShippingDesc"),
    },
    {
      icon: Award,
      title: t("value.quality"),
      description: t("value.qualityDesc"),
    },
    {
      icon: Headphones,
      title: t("value.support"),
      description: t("value.supportDesc"),
    },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {props.map((prop, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6"
              data-testid={`value-prop-${index}`}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <prop.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{prop.title}</h3>
              <p className="text-muted-foreground text-sm">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
