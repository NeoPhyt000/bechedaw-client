import type { Metadata } from "next";
import { AdminReviewsTable } from "@/components/dashboard/AdminReviewsTable";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { ReviewPage } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Reviews | Bechedaw.com" };

export default async function ManageReviewsPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["page"]);
  const { items, pagination }: ReviewPage = await serverFetch(`/reviews?${new URLSearchParams(params)}`);

  return (
    <>
      <PageTitle title="Manage reviews" text="Remove reviews that are abusive or fake." />
      {items.length === 0 ? (
        <StatusMessage title="No reviews found" text="Reviews from buyers will appear here." />
      ) : (
        <AdminReviewsTable reviews={items} />
      )}
      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        getPageUrl={(page) => `/dashboard/admin/reviews?page=${page}`}
      />
    </>
  );
}
