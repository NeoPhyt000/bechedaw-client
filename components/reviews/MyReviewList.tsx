import Link from "next/link";
import { Stars } from "@/components/reviews/Stars";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";

// The reviews a buyer wrote, on "My Reviews" and on the overview page.
export function MyReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-4 xl:grid-cols-2">
      {reviews.map((review) => (
        <li key={review._id} className="space-y-3 rounded-xl border bg-card p-5">
          <div className="flex items-start justify-between gap-4">
            <Link
              href={`/dashboard/user/orders/${review.orderId}`}
              className="min-w-0 font-medium wrap-anywhere hover:text-primary hover:underline"
            >
              {review.listing?.title}
            </Link>
            <Stars rating={review.rating} />
          </div>
          <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-line">{review.comment}</p>
          <p className="text-sm text-muted-foreground">
            Seller: {review.seller?.businessName || review.seller?.name}, {formatDate(review.createdAt)}
          </p>
        </li>
      ))}
    </ul>
  );
}
