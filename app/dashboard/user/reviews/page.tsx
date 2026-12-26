import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { Stars } from "@/components/reviews/Stars";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatDate } from "@/lib/format";
import { requireRole } from "@/lib/session";
import type { Review } from "@/lib/types";

export const metadata: Metadata = { title: "My Reviews | Bechedaw.com" };

export default async function MyReviewsPage() {
  await requireRole("user");
  const reviews: Review[] = await serverFetch("/reviews/mine");

  return (
    <>
      <PageTitle title="My reviews" text="You can review an order after it is delivered." />
      {reviews.length === 0 ? (
        <StatusMessage title="You have no reviews yet" text="Open a delivered order to leave one." />
      ) : (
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
      )}
    </>
  );
}
