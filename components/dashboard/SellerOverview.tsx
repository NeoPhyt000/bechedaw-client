import { ListingStatusChart } from "@/components/charts/ListingStatusChart";
import { MonthlyChart } from "@/components/charts/MonthlyChart";
import { OverviewSection } from "@/components/dashboard/OverviewSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesTable } from "@/components/orders/SalesTable";
import { InfoBox } from "@/components/shared/InfoBox";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatPrice } from "@/lib/format";
import type { SellerStats } from "@/lib/types";

// The numbers and charts of an approved seller.
export async function SellerOverview() {
  const stats: SellerStats = await serverFetch("/stats/seller");
  const { listings } = stats;

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total listings"
            value={listings.total}
            note={`${listings.active} active, ${listings.pending} pending, ${listings.sold} sold`}
          />
          <StatCard label="Orders received" value={stats.totalOrders} />
          <StatCard label="Sales revenue" value={formatPrice(stats.totalRevenue)} />
          <StatCard label="Waiting to be shipped" value={stats.pendingShipments} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <InfoBox title="Monthly revenue (BDT)">
            <MonthlyChart data={stats.monthly} series={[{ key: "revenue", label: "Revenue" }]} />
          </InfoBox>
          <InfoBox title="Monthly orders">
            <MonthlyChart data={stats.monthly} series={[{ key: "orders", label: "Orders" }]} />
          </InfoBox>
        </div>
        <InfoBox title="Listings by status">
          <ListingStatusChart counts={listings} />
        </InfoBox>
      </div>

      <OverviewSection title="Recent orders" href="/dashboard/seller/sales">
        {stats.recentOrders.length === 0 ? (
          <StatusMessage title="You have no sales yet" text="Paid orders for your listings will appear here." />
        ) : (
          <SalesTable orders={stats.recentOrders} />
        )}
      </OverviewSection>
    </div>
  );
}
