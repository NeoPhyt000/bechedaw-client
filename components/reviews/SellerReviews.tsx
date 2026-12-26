import { ReviewCard } from "@/components/reviews/ReviewCard";
import type { SellerRating } from "@/lib/types";

// What other buyers say about this seller, below a listing.
export function SellerReviews({ rating }: { rating: SellerRating }) {
  return (
    <section className="min-w-0">
      <h2 className="mb-4 text-lg font-semibold">Reviews of this seller</h2>
      {rating.items.length === 0 ? (
        <p className="text-muted-foreground">This seller has no reviews yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {rating.items.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}
