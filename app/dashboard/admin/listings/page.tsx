import type { Metadata } from "next";
import { AdminFilters } from "@/components/dashboard/AdminFilters";
import { AdminListingsTable } from "@/components/dashboard/AdminListingsTable";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { ListingPage } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Listings | Bechedaw.com" };

const pagePath = "/dashboard/admin/listings";

const statusOptions = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Active" },
  { value: "rejected", label: "Rejected" },
  { value: "sold", label: "Sold" },
];

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "popular", label: "Most viewed" },
];

export default async function ManageListingsPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["search", "status", "sort", "page"]);
  const { items, pagination }: ListingPage = await serverFetch(`/listings/admin?${new URLSearchParams(params)}`);

  function getPageUrl(page: number) {
    return `${pagePath}?${new URLSearchParams({ ...params, page: String(page) })}`;
  }

  return (
    <>
      <PageTitle title="Manage listings" text={`${pagination.total} found`} />
      <AdminFilters
        key={JSON.stringify(params)}
        action={pagePath}
        placeholder="Search title or description"
        search={params.search}
        selects={[
          { name: "status", label: "Listing status", value: params.status, options: statusOptions },
          { name: "sort", label: "Sort listings", value: params.sort, options: sortOptions },
        ]}
      />
      {items.length === 0 ? (
        <StatusMessage title="No listings found" text="Try another search or status." />
      ) : (
        <AdminListingsTable listings={items} />
      )}
      <Pagination page={pagination.page} totalPages={pagination.totalPages} getPageUrl={getPageUrl} />
    </>
  );
}
