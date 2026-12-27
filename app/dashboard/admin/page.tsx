import type { Metadata } from "next";
import { BarList } from "@/components/charts/BarList";
import { ListingStatusChart } from "@/components/charts/ListingStatusChart";
import { MonthlyChart } from "@/components/charts/MonthlyChart";
import { OverviewSection } from "@/components/dashboard/OverviewSection";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { StatCard } from "@/components/dashboard/StatCard";
import { TopSellersTable } from "@/components/dashboard/TopSellersTable";
import { InfoBox } from "@/components/shared/InfoBox";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatPrice } from "@/lib/format";
import { requireRole } from "@/lib/session";
import type { AdminStats } from "@/lib/types";

export const metadata: Metadata = { title: "Admin Dashboard | Bechedaw.com" };

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");
  const stats: AdminStats = await serverFetch("/stats/admin");
  const { listings, sellers } = stats;

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <PageTitle title="Admin dashboard" text={`Welcome, ${user.name}.`} />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Total revenue" value={formatPrice(stats.totalRevenue)} />
          <StatCard label="Total orders" value={stats.totalOrders} />
          <StatCard
            label="Total listings"
            value={listings.total}
            note={`${listings.active} active, ${listings.pending} pending, ${listings.sold} sold`}
          />
          <StatCard label="Total users" value={stats.totalUsers} />
          <StatCard
            label="Total sellers"
            value={sellers.total}
            note={`${sellers.approved} approved, ${sellers.pending} pending`}
          />
          <StatCard label="Seller applications to review" value={stats.pendingApplications} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <InfoBox title="Monthly revenue (BDT)">
            <MonthlyChart data={stats.monthlyOrders} series={[{ key: "revenue", label: "Revenue" }]} />
          </InfoBox>
          <InfoBox title="Monthly orders">
            <MonthlyChart data={stats.monthlyOrders} series={[{ key: "orders", label: "Orders" }]} />
          </InfoBox>
          <InfoBox title="New listings per month">
            <MonthlyChart data={stats.monthlyListings} series={[{ key: "listings", label: "Listings" }]} />
          </InfoBox>
          <InfoBox title="Reviewed seller applications">
            <MonthlyChart
              data={stats.monthlyApplications}
              series={[
                { key: "approved", label: "Approved" },
                { key: "rejected", label: "Rejected" },
              ]}
            />
          </InfoBox>
          <InfoBox title="Listings by status">
            <ListingStatusChart counts={listings} />
          </InfoBox>
          <InfoBox title="Most popular categories">
            <BarList items={stats.popularCategories} emptyText="No listings yet." />
          </InfoBox>
        </div>
      </div>

      <OverviewSection title="Top sellers" href="/dashboard/admin/sellers">
        {stats.topSellers.length === 0 ? (
          <StatusMessage title="No sales yet" text="Sellers with paid orders will appear here." />
        ) : (
          <TopSellersTable sellers={stats.topSellers} />
        )}
      </OverviewSection>
    </div>
  );
}
