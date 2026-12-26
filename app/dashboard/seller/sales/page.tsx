import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SalesTable } from "@/components/orders/SalesTable";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { requireApprovedSeller } from "@/lib/session";
import type { Order } from "@/lib/types";

export const metadata: Metadata = { title: "My Sales | Bechedaw.com" };

export default async function MySalesPage() {
  await requireApprovedSeller();
  const orders: Order[] = await serverFetch("/orders/sales");

  return (
    <>
      <PageTitle title="My sales" text="Send the product, then mark the order as shipped." />
      {orders.length === 0 ? (
        <StatusMessage title="You have no sales yet" text="Paid orders for your listings will appear here." />
      ) : (
        <SalesTable orders={orders} />
      )}
    </>
  );
}
