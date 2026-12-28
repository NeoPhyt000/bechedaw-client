import { Stars } from "@/components/reviews/Stars";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";

// One review from a buyer, on the homepage and the listing page.
export function ReviewCard({ review }: { review: Review }) {
  const name = review.reviewer?.name ?? "Bechedaw buyer";

  return (
    <article className="flex h-full min-w-0 flex-col gap-4 rounded-xl border bg-card p-5">
      <Stars rating={review.rating} />
      <p className="flex-1 leading-relaxed wrap-anywhere whitespace-pre-line">{review.comment}</p>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={review.reviewer?.profileImage ?? undefined} alt="" />
          <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 text-sm">
          <p className="truncate font-medium">{name}</p>
          <p className="truncate text-muted-foreground">
            {review.listing?.title}, {formatDate(review.createdAt)}
          </p>
        </div>
      </div>
    </article>
  );
}
