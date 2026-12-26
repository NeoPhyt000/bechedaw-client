import type { Metadata } from "next";
import { BuyerOrderDetails } from "@/components/orders/BuyerOrderDetails";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Order Details | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

export default async function PurchaseDetailsPage({ params }: Props) {
  await requireRole("seller");
  return <BuyerOrderDetails id={(await params).id} />;
}
