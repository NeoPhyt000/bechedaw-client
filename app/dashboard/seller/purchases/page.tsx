import type { Metadata } from "next";
import { BuyerOrders } from "@/components/orders/BuyerOrders";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My Purchases | Bechedaw.com" };

export default async function MyPurchasesPage() {
  await requireRole("seller");
  return <BuyerOrders title="My purchases" basePath="/dashboard/seller/purchases" />;
}
