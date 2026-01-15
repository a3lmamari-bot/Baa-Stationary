import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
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

const reviewSchema = z.object({
  customerName: z.string().min(2),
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

  const form = useForm<ReviewData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      customerName: "",
      rating: 0,
      comment: "",
    },
  });

  const onSubmit = async (data: ReviewData) => {
    setIsLoading(true);
    try {
      const customerId = localStorage.getItem("customerId");
      await apiRequest("POST", "/api/reviews", {
        ...data,
        productId,
        customerId,
      });

      toast({
        title: language === "ar" ? "شكراً لك!" : "Thank you!",
        description: language === "ar" 
          ? "تم إرسال تقييمك وسيتم نشره قريباً" 
          : "Your review has been submitted and will be published soon",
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

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("checkout.name")}</FormLabel>
              <FormControl>
                <Input
                  placeholder={language === "ar" ? "اسمك" : "Your name"}
                  {...field}
                  data-testid="input-review-name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
  );
}
