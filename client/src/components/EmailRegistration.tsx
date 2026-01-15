import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const registrationSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
});

type RegistrationData = z.infer<typeof registrationSchema>;

interface EmailRegistrationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (customerId: string, email: string) => void;
}

export function EmailRegistration({ open, onOpenChange, onSuccess }: EmailRegistrationProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      email: "",
      name: "",
      phone: "",
    },
  });

  const onSubmit = async (data: RegistrationData) => {
    setIsLoading(true);
    try {
      const response = await apiRequest("POST", "/api/customers/register", {
        ...data,
        preferredLanguage: language,
      });
      const result = await response.json();
      
      if (result.customerId) {
        localStorage.setItem("customerId", result.customerId);
        localStorage.setItem("customerEmail", data.email);
        if (data.name) {
          localStorage.setItem("customerName", data.name);
        }
        onSuccess(result.customerId, data.email);
        onOpenChange(false);
        toast({
          title: language === "ar" ? "مرحباً بك!" : "Welcome!",
          description: language === "ar" ? "تم تسجيلك بنجاح" : "You have been registered successfully",
        });
      }
    } catch (error) {
      toast({
        title: t("general.error"),
        description: language === "ar" ? "حدث خطأ، حاول مرة أخرى" : "Something went wrong, please try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            {t("auth.register")}
          </DialogTitle>
          <DialogDescription>
            {t("auth.emailRequired")}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("checkout.email")} *</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder={t("auth.enterEmail")}
                        className="pl-10"
                        {...field}
                        data-testid="input-register-email"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("checkout.name")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={t("checkout.name")}
                        className="pl-10"
                        {...field}
                        data-testid="input-register-name"
                      />
                    </div>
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
                  <FormLabel>{t("checkout.phone")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="tel"
                        placeholder="+966 50 123 4567"
                        className="pl-10"
                        dir="ltr"
                        {...field}
                        data-testid="input-register-phone"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              data-testid="button-register-submit"
            >
              {isLoading ? t("general.loading") : t("auth.continue")}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
