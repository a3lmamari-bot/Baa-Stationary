import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { StarRating } from "./StarRating";
import { useLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { EmailRegistration } from "./EmailRegistration";
import { Mail, User } from "lucide-react";

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

type ReviewData = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  productId: string;
  onSuccess?: () => void;
}

export function ReviewForm({ productId, onSuccess }: ReviewFormProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customerEmail, setCustomerEmail] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState<string | null>(null);
  const [showRegistration, setShowRegistration] = useState(false);

  useEffect(() => {
    const storedId = localStorage.getItem("customerId");
    const storedEmail = localStorage.getItem("customerEmail");
    const storedName = localStorage.getItem("customerName");
    if (storedId && storedEmail) {
      setCustomerId(storedId);
      setCustomerEmail(storedEmail);
      setCustomerName(storedName || storedEmail.split("@")[0]);
    }
  }, []);

  const form = useForm<ReviewData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      comment: "",
    },
  });

  const onSubmit = async (data: ReviewData) => {
    if (!customerId || !customerEmail) {
      setShowRegistration(true);
      return;
    }

    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/reviews", {
        ...data,
        productId,
        customerId,
        customerName: customerName || customerEmail.split("@")[0],
        customerEmail,
      });

      toast({
        title: language === "ar" ? "شكراً لك!" : "Thank you!",
        description: language === "ar" 
          ? "تم إرسال تقييمك وسيتم نشره بعد المراجعة" 
          : "Your review has been submitted and will be published after review",
      });

      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/reviews", productId] });
      onSuccess?.();
    } catch (error) {
      toast({
        title: t("general.error"),
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegistrationSuccess = (id: string, email: string) => {
    setCustomerId(id);
    setCustomerEmail(email);
    setCustomerName(email.split("@")[0]);
    localStorage.setItem("customerName", email.split("@")[0]);
    setShowRegistration(false);
  };

  if (!customerId || !customerEmail) {
    return (
      <div className="space-y-4">
        <Alert>
          <Mail className="h-4 w-4" />
          <AlertDescription>
            {language === "ar" 
              ? "يجب التسجيل بالبريد الإلكتروني لإضافة تقييم" 
              : "You must register with your email to add a review"}
          </AlertDescription>
        </Alert>
        
        <Button 
          onClick={() => setShowRegistration(true)}
          data-testid="button-register-for-review"
        >
          {language === "ar" ? "سجل الآن لإضافة تقييم" : "Register to Add Review"}
        </Button>

        <EmailRegistration 
          open={showRegistration}
          onOpenChange={setShowRegistration}
          onSuccess={handleRegistrationSuccess}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
        <User className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {language === "ar" ? "نشر التقييم باسم:" : "Posting review as:"}
        </span>
        <span className="text-sm font-medium">{customerEmail}</span>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("reviews.rating")}</FormLabel>
                <FormControl>
                  <StarRating
                    rating={field.value}
                    size="lg"
                    interactive
                    onRatingChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="comment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("reviews.yourReview")}</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={language === "ar" ? "شاركنا رأيك..." : "Share your thoughts..."}
                    rows={4}
                    {...field}
                    data-testid="input-review-comment"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            disabled={isLoading}
            data-testid="button-submit-review"
          >
            {isLoading ? t("general.loading") : t("reviews.submit")}
          </Button>
        </form>
      </Form>
    </div>
  );
}
