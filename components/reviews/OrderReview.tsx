import { ReviewForm } from "@/components/reviews/ReviewForm";
import { Stars } from "@/components/reviews/Stars";
import type { Order } from "@/lib/types";

// On the order page: the review form, or the review the buyer already wrote.
export function OrderReview({ order }: { order: Order }) {
  const { review } = order;

  if (!review) return <ReviewForm orderId={order._id} />;
  if (review.isRemoved) {
    return <p className="text-sm text-muted-foreground">Your review was removed by an admin.</p>;
  }
  return (
    <div className="space-y-3">
      <Stars rating={review.rating} />
      <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-line">{review.comment}</p>
    </div>
  );
}
