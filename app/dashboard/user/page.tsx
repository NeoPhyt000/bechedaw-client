import type { Metadata } from "next";
import { OverviewSection } from "@/components/dashboard/OverviewSection";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { StatCard } from "@/components/dashboard/StatCard";
import { BuyerOrdersTable } from "@/components/orders/BuyerOrdersTable";
import { MyReviewList } from "@/components/reviews/MyReviewList";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { formatPrice } from "@/lib/format";
import { requireRole } from "@/lib/session";
import type { BuyerStats } from "@/lib/types";

export const metadata: Metadata = { title: "Buyer Dashboard | Bechedaw.com" };

export default async function UserDashboardPage() {
  const user = await requireRole("user");
  const stats: BuyerStats = await serverFetch("/stats/user");

  return (
    <div className="space-y-10">
      <div>
        <PageTitle title="Buyer dashboard" text={`Welcome, ${user.name}.`} />
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Orders placed" value={stats.totalOrders} />
          <StatCard label="Total spent" value={formatPrice(stats.totalSpent)} />
          <StatCard label="Wishlist" value={stats.wishlistCount} />
        </div>
      </div>

      <OverviewSection title="Recent orders" href="/dashboard/user/orders">
        {stats.recentOrders.length === 0 ? (
          <StatusMessage title="You have no orders yet" text="Products you buy will appear here." />
        ) : (
          <BuyerOrdersTable orders={stats.recentOrders} basePath="/dashboard/user/orders" />
        )}
      </OverviewSection>

      <OverviewSection title="Recent reviews" href="/dashboard/user/reviews">
        {stats.recentReviews.length === 0 ? (
          <StatusMessage title="You have no reviews yet" text="Open a delivered order to leave one." />
        ) : (
          <MyReviewList reviews={stats.recentReviews} />
        )}
      </OverviewSection>
    </div>
  );
}
