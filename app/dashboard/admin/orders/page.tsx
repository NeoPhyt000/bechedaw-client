import type { Metadata } from "next";
import { AdminFilters } from "@/components/dashboard/AdminFilters";
import { AdminOrdersTable } from "@/components/dashboard/AdminOrdersTable";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { OrderPage } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Orders | Bechedaw.com" };

const pagePath = "/dashboard/admin/orders";

const statusOptions = [
  { value: "", label: "All orders" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "refunded", label: "Refunded" },
];

const paymentOptions = [
  { value: "", label: "All payments" },
  { value: "unpaid", label: "Unpaid" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

const refundOptions = [
  { value: "", label: "Any refund status" },
  { value: "requested", label: "Refund requested" },
];

export default async function ManageOrdersPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["search", "status", "paymentStatus", "refund", "from", "to", "page"]);
  const { items, pagination }: OrderPage = await serverFetch(`/orders/admin?${new URLSearchParams(params)}`);

  function getPageUrl(page: number) {
    return `${pagePath}?${new URLSearchParams({ ...params, page: String(page) })}`;
  }

  return (
    <>
      <PageTitle title="Manage orders" text={`${pagination.total} found`} />
      <AdminFilters
        key={JSON.stringify(params)}
        action={pagePath}
        placeholder="Search order ID, name or email"
        search={params.search}
        selects={[
          { name: "status", label: "Order status", value: params.status, options: statusOptions },
          { name: "paymentStatus", label: "Payment status", value: params.paymentStatus, options: paymentOptions },
          { name: "refund", label: "Refund requests", value: params.refund, options: refundOptions },
        ]}
        dates={[
          { name: "from", label: "From", value: params.from },
          { name: "to", label: "To", value: params.to },
        ]}
      />
      {items.length === 0 ? (
        <StatusMessage title="No orders found" text="Try another search or filter." />
      ) : (
        <AdminOrdersTable orders={items} />
      )}
      <Pagination page={pagination.page} totalPages={pagination.totalPages} getPageUrl={getPageUrl} />
    </>
  );
}
