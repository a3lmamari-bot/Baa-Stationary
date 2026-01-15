import { StarRating } from "./StarRating";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n";
import type { Review } from "@shared/schema";

interface ReviewCardProps {
  review: Review;
  showProductName?: boolean;
  productName?: string;
}

export function ReviewCard({ review, showProductName, productName }: ReviewCardProps) {
  const { t } = useLanguage();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString();
  };

  const maskEmail = (email: string) => {
    if (!email) return "";
    const [localPart, domain] = email.split("@");
    if (!domain) return email;
    if (localPart.length <= 2) {
      return `${localPart[0]}***@${domain}`;
    }
    return `${localPart.slice(0, 2)}***@${domain}`;
  };

  return (
    <Card className="border-card-border" data-testid={`card-review-${review.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary">
              {getInitials(review.customerName || review.customerEmail?.split("@")[0] || "U")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-medium text-sm">
                {review.customerEmail ? maskEmail(review.customerEmail) : review.customerName}
              </span>
              <Badge variant="secondary" className="text-xs">
                {t("reviews.verified")}
              </Badge>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <StarRating rating={review.rating} size="sm" />
              <span className="text-xs text-muted-foreground">
                {formatDate(review.createdAt)}
              </span>
            </div>
            {showProductName && productName && (
              <p className="text-xs text-muted-foreground mb-2">
                {productName}
              </p>
            )}
            {review.comment && (
              <p className="text-sm text-foreground leading-relaxed">
                {review.comment}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
