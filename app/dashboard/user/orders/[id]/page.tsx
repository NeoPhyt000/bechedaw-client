import type { Metadata } from "next";
import { BuyerOrderDetails } from "@/components/orders/BuyerOrderDetails";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Order Details | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

export default async function OrderDetailsPage({ params }: Props) {
  await requireRole("user");
  return <BuyerOrderDetails id={(await params).id} />;
}
