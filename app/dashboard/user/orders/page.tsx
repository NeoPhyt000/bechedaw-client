import type { Metadata } from "next";
import { BuyerOrders } from "@/components/orders/BuyerOrders";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My Orders | Bechedaw.com" };

export default async function MyOrdersPage() {
  await requireRole("user");
  return <BuyerOrders title="My orders" basePath="/dashboard/user/orders" />;
}
