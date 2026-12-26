import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountOrdersTable } from "@/components/dashboard/AccountOrdersTable";
import { AdminListingsTable } from "@/components/dashboard/AdminListingsTable";
import { BanButton } from "@/components/dashboard/BanButton";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { AccountStatusBadge } from "@/components/shared/StatusBadge";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatDate } from "@/lib/format";
import { requireRole } from "@/lib/session";
import type { AccountDetails } from "@/lib/types";

export const metadata: Metadata = { title: "Account Details | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

const roleNames = { user: "Buyer", seller: "Seller", admin: "Admin" };

// Buyers and sellers use the same page. Sellers also get their listings and sales.
export default async function AccountDetailsPage({ params }: Props) {
  await requireRole("admin");
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) notFound();

  const account: AccountDetails | null = await serverFetch(`/users/${id}`, { allowNotFound: true });
  if (!account) notFound();
  const { user, orders, listings, sales } = account;

  const details = [
    { label: "Account type", value: roleNames[user.role] },
    { label: "Phone", value: user.phone || "Not given" },
    { label: "Address", value: user.address || "Not given" },
    { label: "Joined", value: formatDate(user.createdAt) },
  ];
  if (user.role === "seller") details.push({ label: "Business", value: user.businessName || "Not given" });

  return (
    <div className="space-y-10">
      <section>
        <PageTitle title={user.name} text={user.email}>
          {user.role !== "admin" && <BanButton user={user} />}
        </PageTitle>
        <div className="rounded-xl border bg-card p-5 sm:p-6">
          <AccountStatusBadge isBanned={user.isBanned} />
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 xl:grid-cols-3">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="mt-0.5 font-medium wrap-anywhere">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {user.role === "seller" && (
        <>
          <section>
            <h2 className="mb-3 text-lg font-semibold">Listings ({listings.length})</h2>
            {listings.length === 0 ? (
              <StatusMessage title="No listings yet" text="This seller has not created a listing." />
            ) : (
              <AdminListingsTable listings={listings} />
            )}
          </section>
          <section>
            <h2 className="mb-3 text-lg font-semibold">Sales ({sales.length})</h2>
            <AccountOrdersTable orders={sales} person="buyer" />
          </section>
        </>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Orders placed ({orders.length})</h2>
        <AccountOrdersTable orders={orders} person="seller" />
      </section>
    </div>
  );
}
