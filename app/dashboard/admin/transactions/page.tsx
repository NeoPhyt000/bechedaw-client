import type { Metadata } from "next";
import { AdminFilters } from "@/components/dashboard/AdminFilters";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { StatCard } from "@/components/dashboard/StatCard";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatPrice } from "@/lib/format";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { PaymentPage } from "@/lib/types";

export const metadata: Metadata = { title: "Transactions | Bechedaw.com" };

const pagePath = "/dashboard/admin/transactions";

const statusOptions = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export default async function TransactionsPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["search", "status", "page"]);
  const { items, totals, pagination }: PaymentPage = await serverFetch(`/payments?${new URLSearchParams(params)}`);

  function getPageUrl(page: number) {
    return `${pagePath}?${new URLSearchParams({ ...params, page: String(page) })}`;
  }

  return (
    <>
      <PageTitle title="Transactions" text="Every payment on the platform." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Total revenue, without refunds" value={formatPrice(totals.revenue)} />
        <StatCard label="Total refunded" value={formatPrice(totals.refunded)} />
      </div>
      <AdminFilters
        key={JSON.stringify(params)}
        action={pagePath}
        placeholder="Search transaction or order ID"
        search={params.search}
        selects={[{ name: "status", label: "Payment status", value: params.status, options: statusOptions }]}
      />
      {items.length === 0 ? (
        <StatusMessage title="No transactions found" text="Try another search or status." />
      ) : (
        <TransactionsTable payments={items} />
      )}
      <Pagination page={pagination.page} totalPages={pagination.totalPages} getPageUrl={getPageUrl} />
    </>
  );
}
