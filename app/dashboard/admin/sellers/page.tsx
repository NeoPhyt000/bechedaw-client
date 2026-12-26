import type { Metadata } from "next";
import { AdminFilters } from "@/components/dashboard/AdminFilters";
import { ApplicationList } from "@/components/dashboard/ApplicationList";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SellersTable } from "@/components/dashboard/SellersTable";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { readParams, type PageParams } from "@/lib/read-params";
import { requireRole } from "@/lib/session";
import type { Seller, SellerApplication } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Sellers | Bechedaw.com" };

const statusOptions = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default async function ManageSellersPage({ searchParams }: { searchParams: PageParams }) {
  await requireRole("admin");
  const params = await readParams(searchParams, ["search", "status"]);

  const [applications, sellers]: [SellerApplication[], Seller[]] = await Promise.all([
    serverFetch("/sellers/applications?status=pending"),
    serverFetch(`/sellers?${new URLSearchParams(params)}`),
  ]);

  return (
    <>
      <PageTitle title="Manage sellers" />

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-semibold">Applications to review ({applications.length})</h2>
        {applications.length === 0 ? (
          <StatusMessage title="Nothing to review" text="New seller applications will appear here." />
        ) : (
          <ApplicationList applications={applications} />
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Seller accounts</h2>
        <AdminFilters
          key={JSON.stringify(params)}
          action="/dashboard/admin/sellers"
          placeholder="Search name, email or business"
          search={params.search}
          selects={[{ name: "status", label: "Seller status", value: params.status, options: statusOptions }]}
        />
        {sellers.length === 0 ? (
          <StatusMessage title="No sellers found" text="Try another search or status." />
        ) : (
          <SellersTable sellers={sellers} />
        )}
      </section>
    </>
  );
}
