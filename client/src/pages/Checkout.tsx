import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { CreditCard, Truck, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { SiPaypal, SiVisa, SiMastercard } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmailRegistration } from "@/components/EmailRegistration";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import PayPalButton from "@/components/PayPalButton";

const shippingCountries = [
  { code: "SA", nameEn: "Saudi Arabia", nameAr: "السعودية", baseRate: 5, perKg: 2 },
  { code: "AE", nameEn: "United Arab Emirates", nameAr: "الإمارات", baseRate: 5, perKg: 2 },
  { code: "KW", nameEn: "Kuwait", nameAr: "الكويت", baseRate: 6, perKg: 2.5 },
  { code: "BH", nameEn: "Bahrain", nameAr: "البحرين", baseRate: 6, perKg: 2.5 },
  { code: "QA", nameEn: "Qatar", nameAr: "قطر", baseRate: 6, perKg: 2.5 },
  { code: "OM", nameEn: "Oman", nameAr: "عمان", baseRate: 6, perKg: 2.5 },
  { code: "EG", nameEn: "Egypt", nameAr: "مصر", baseRate: 8, perKg: 3 },
  { code: "JO", nameEn: "Jordan", nameAr: "الأردن", baseRate: 8, perKg: 3 },
  { code: "LB", nameEn: "Lebanon", nameAr: "لبنان", baseRate: 10, perKg: 4 },
  { code: "US", nameEn: "United States", nameAr: "الولايات المتحدة", baseRate: 15, perKg: 5 },
  { code: "GB", nameEn: "United Kingdom", nameAr: "المملكة المتحدة", baseRate: 15, perKg: 5 },
  { code: "DE", nameEn: "Germany", nameAr: "ألمانيا", baseRate: 15, perKg: 5 },
  { code: "FR", nameEn: "France", nameAr: "فرنسا", baseRate: 15, perKg: 5 },
];

const checkoutSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  country: z.string().min(2),
  city: z.string().min(2),
  address: z.string().min(5),
  zip: z.string().optional(),
  note: z.string().optional(),
});

type CheckoutData = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { t, language } = useLanguage();
  const { formatPrice, convertPrice, currency } = useCurrency();
  const { items, subtotal, totalWeight, clearCart } = useCart();
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customerEmail, setCustomerEmail] = useState<string | null>(null);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");

  const ArrowIcon = language === "ar" ? ArrowRight : ArrowLeft;

  // Check available payment methods
  const { data: paymentMethods } = useQuery<{ paypal: boolean; card: boolean }>({
    queryKey: ["/api/payment-methods"],
  });

  const form = useForm<CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      phone: "",
      country: "",
      city: "",
      address: "",
      zip: "",
      note: "",
    },
  });

  useEffect(() => {
    const storedId = localStorage.getItem("customerId");
    const storedEmail = localStorage.getItem("customerEmail");
    if (storedId && storedEmail) {
      setCustomerId(storedId);
      setCustomerEmail(storedEmail);
    } else if (items.length > 0) {
      setShowEmailDialog(true);
    }
  }, [items.length]);

  const countryData = shippingCountries.find((c) => c.code === selectedCountry);
  
  const calculateShipping = (): number => {
    if (!countryData) return 0;
    const hasDigitalOnly = items.every((item) => item.product.isDigital);
    if (hasDigitalOnly) return 0;
    return countryData.baseRate + (totalWeight * countryData.perKg);
  };

  const shippingCost = calculateShipping();
  const total = subtotal + shippingCost;

  const handleEmailSuccess = (id: string, email: string) => {
    setCustomerId(id);
    setCustomerEmail(email);
  };

  const onSubmit = async (data: CheckoutData) => {
    if (!customerId) {
      setShowEmailDialog(true);
      return;
    }

    setIsProcessing(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item.product.id,
        name: language === "ar" ? item.product.nameAr : item.product.nameEn,
        price: item.product.price,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
      }));

      const response = await apiRequest("POST", "/api/checkout", {
        customerId,
        items: orderItems,
        subtotal: subtotal.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        total: total.toFixed(2),
        shippingAddress: {
          name: data.name,
          phone: data.phone,
          country: data.country,
          city: data.city,
          address: data.address,
          zip: data.zip,
        },
        customerNote: data.note,
      });

      const result = await response.json();

      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      } else if (result.orderId) {
        clearCart();
        toast({
          title: language === "ar" ? "تم الطلب بنجاح!" : "Order placed successfully!",
          description: language === "ar" 
            ? `رقم الطلب: ${result.orderId}` 
            : `Order ID: ${result.orderId}`,
        });
        navigate("/");
      }
    } catch (error) {
      toast({
        title: t("general.error"),
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">{t("cart.empty")}</h1>
        <Button onClick={() => navigate("/shop")}>{t("cart.continueShopping")}</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        className="gap-2 mb-6"
        onClick={() => navigate("/shop")}
        data-testid="button-back-to-shop"
      >
        <ArrowIcon className="h-4 w-4" />
        {t("cart.continueShopping")}
      </Button>

      <h1 className="text-3xl font-bold mb-8">{t("checkout.title")}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                {t("checkout.shippingInfo")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {customerEmail && (
                <div className="mb-6 p-3 bg-muted rounded-md">
                  <span className="text-sm text-muted-foreground">{t("checkout.email")}:</span>
                  <span className="font-medium ml-2">{customerEmail}</span>
                </div>
              )}

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("checkout.name")} *</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-checkout-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("checkout.phone")} *</FormLabel>
                          <FormControl>
                            <Input type="tel" dir="ltr" {...field} data-testid="input-checkout-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("checkout.country")} *</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSelectedCountry(value);
                          }}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-checkout-country">
                              <SelectValue placeholder={t("checkout.country")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {shippingCountries.map((country) => (
                              <SelectItem key={country.code} value={country.code}>
                                {language === "ar" ? country.nameAr : country.nameEn}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("checkout.city")} *</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-checkout-city" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="zip"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("checkout.zip")}</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-checkout-zip" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("checkout.address")} *</FormLabel>
                        <FormControl>
                          <Textarea rows={3} {...field} data-testid="input-checkout-address" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="note"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("checkout.note")}</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={t("checkout.notePlaceholder")}
                            rows={3}
                            {...field}
                            data-testid="input-checkout-note"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator className="my-6" />

                  {/* Payment Method Selection */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      {language === "ar" ? "طريقة الدفع" : "Payment Method"}
                    </h3>

                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={(value) => setPaymentMethod(value as "card" | "paypal")}
                      className="space-y-3"
                    >
                      {/* Credit/Debit Card Option */}
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <RadioGroupItem value="card" id="card" data-testid="radio-payment-card" />
                        <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                          <div className="flex items-center gap-2">
                            <SiVisa className="h-6 w-8 text-[#1A1F71]" />
                            <SiMastercard className="h-6 w-8 text-[#EB001B]" />
                          </div>
                          <span>{language === "ar" ? "بطاقة ائتمان / خصم" : "Credit / Debit Card"}</span>
                        </Label>
                      </div>

                      {/* PayPal Option */}
                      {paymentMethods?.paypal && (
                        <div className="flex items-center space-x-3 rtl:space-x-reverse">
                          <RadioGroupItem value="paypal" id="paypal" data-testid="radio-payment-paypal" />
                          <Label htmlFor="paypal" className="flex items-center gap-3 cursor-pointer flex-1">
                            <SiPaypal className="h-6 w-6 text-[#003087]" />
                            <span>PayPal</span>
                          </Label>
                        </div>
                      )}
                    </RadioGroup>
                  </div>

                  {/* Show PayPal button or Card checkout button based on selection */}
                  {paymentMethod === "paypal" && paymentMethods?.paypal ? (
                    <div className="mt-6">
                      <PayPalButton
                        amount={total.toFixed(2)}
                        currency="USD"
                        intent="CAPTURE"
                        onSuccess={async (data) => {
                          clearCart();
                          toast({
                            title: language === "ar" ? "تم الدفع بنجاح!" : "Payment successful!",
                            description: language === "ar" 
                              ? "شكراً لطلبك" 
                              : "Thank you for your order",
                          });
                          navigate("/");
                        }}
                        onError={(error) => {
                          toast({
                            title: t("general.error"),
                            description: language === "ar" ? "فشل الدفع" : "Payment failed",
                            variant: "destructive",
                          });
                        }}
                      />
                    </div>
                  ) : (
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full gap-2 mt-6"
                      disabled={isProcessing}
                      data-testid="button-place-order"
                    >
                      <CreditCard className="h-5 w-5" />
                      {isProcessing ? t("checkout.processing") : t("checkout.placeOrder")}
                    </Button>
                  )}
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-card-border sticky top-24">
            <CardHeader>
              <CardTitle>{t("checkout.orderSummary")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Items */}
              <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                {items.map((item) => {
                  const name = language === "ar" ? item.product.nameAr : item.product.nameEn;
                  const price = parseFloat(item.product.price);
                  return (
                    <div
                      key={`${item.product.id}-${item.selectedColor}`}
                      className="flex gap-3"
                    >
                      <div className="w-14 h-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={item.product.images?.[0] || "/placeholder.jpg"}
                          alt={name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">{name}</p>
                        <p className="text-xs text-muted-foreground">
                          x{item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium">
                        {formatPrice(price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("cart.subtotal")}</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("cart.shipping")}</span>
                  <span>
                    {shippingCost > 0 ? formatPrice(shippingCost) : language === "ar" ? "مجاني" : "Free"}
                  </span>
                </div>
                {totalWeight > 0 && (
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{t("products.weight")}</span>
                    <span>{totalWeight.toFixed(2)} {t("general.kg")}</span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>{t("cart.total")}</span>
                <span className="text-primary" data-testid="text-checkout-total">
                  {formatPrice(total)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <EmailRegistration
        open={showEmailDialog}
        onOpenChange={setShowEmailDialog}
        onSuccess={handleEmailSuccess}
      />
    </div>
  );
}
