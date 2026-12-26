import { PageTitle } from "@/components/dashboard/PageTitle";
import { BuyerOrdersTable } from "@/components/orders/BuyerOrdersTable";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import type { Order } from "@/lib/types";

type Props = { title: string; basePath: string };

// The full "My Orders" page. Buyers and sellers use the same one.
export async function BuyerOrders({ title, basePath }: Props) {
  const orders: Order[] = await serverFetch("/orders/mine");

  return (
    <>
      <PageTitle title={title} text="Everything you bought on Bechedaw." />
      {orders.length === 0 ? (
        <StatusMessage title="You have no orders yet" text="Products you buy will appear here." />
      ) : (
        <BuyerOrdersTable orders={orders} basePath={basePath} />
      )}
    </>
  );
}
