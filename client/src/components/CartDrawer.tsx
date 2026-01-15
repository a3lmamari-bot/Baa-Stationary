import { Link } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart } from "@/lib/cart";

export function CartDrawer() {
  const { t, language } = useLanguage();
  const { formatPrice } = useCurrency();
  const { items, removeItem, updateQuantity, subtotal, isOpen, setIsOpen } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent 
        side={language === "ar" ? "left" : "right"} 
        className="w-full sm:max-w-lg flex flex-col"
      >
        <SheetHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              {t("cart.title")}
            </SheetTitle>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12">
            <ShoppingBag className="h-16 w-16 text-muted-foreground/50" />
            <p className="text-muted-foreground">{t("cart.empty")}</p>
            <Link href="/shop">
              <Button onClick={() => setIsOpen(false)} data-testid="button-continue-shopping">
                {t("cart.continueShopping")}
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {items.map((item) => {
                  const name = language === "ar" ? item.product.nameAr : item.product.nameEn;
                  const price = parseFloat(item.product.price);
                  const image = item.product.images?.[0] || "/placeholder.jpg";

                  return (
                    <div 
                      key={`${item.product.id}-${item.selectedColor}`} 
                      className="flex gap-4"
                      data-testid={`cart-item-${item.product.id}`}
                    >
                      <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={image}
                          alt={name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2">{name}</h4>
                        {item.selectedColor && (
                          <div className="flex items-center gap-1 mt-1">
                            <div
                              className="w-3 h-3 rounded-full border"
                              style={{ backgroundColor: item.selectedColor }}
                            />
                            <span className="text-xs text-muted-foreground">
                              {item.selectedColor}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-primary">{formatPrice(price)}</span>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              data-testid={`button-decrease-${item.product.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              data-testid={`button-increase-${item.product.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-destructive"
                              onClick={() => removeItem(item.product.id)}
                              data-testid={`button-remove-${item.product.id}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="pt-4 space-y-4">
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("cart.subtotal")}</span>
                  <span className="font-medium" data-testid="text-cart-subtotal">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("checkout.estimatedShipping")}
                </p>
              </div>
              <Link href="/checkout" className="block">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => setIsOpen(false)}
                  data-testid="button-checkout"
                >
                  {t("cart.checkout")}
                </Button>
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
