import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { MyReviewList } from "@/components/reviews/MyReviewList";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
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
        <MyReviewList reviews={reviews} />
      )}
    </>
  );
}
