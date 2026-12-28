import { notFound } from "next/navigation";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { OrderInfo } from "@/components/orders/OrderInfo";
import { RefundDialog } from "@/components/orders/RefundDialog";
import { ReceiptButton } from "@/components/receipt/ReceiptButton";
import { OrderReview } from "@/components/reviews/OrderReview";
import { InfoBox } from "@/components/shared/InfoBox";
import { LinkButton } from "@/components/shared/LinkButton";
import { serverFetch } from "@/lib/api/server";
import type { Order } from "@/lib/types";

// The full order page. Buyers and sellers use the same one.
export async function BuyerOrderDetails({ id }: { id: string }) {
  // A wrong id in the URL shows the 404 page.
  if (!/^[0-9a-f]{24}$/i.test(id)) notFound();
  const order: Order | null = await serverFetch(`/orders/mine/${id}`, { allowNotFound: true });
  if (!order) notFound();

  // The other products from the same cart payment, for one receipt with all of them.
  const isPaid = order.paymentStatus === "paid";
  const together: Order[] = isPaid ? await serverFetch(`/orders/mine/${id}/together`) : [];
  const paidTogether = together.filter((item) => item.paymentStatus === "paid");

  return (
    <>
      <PageTitle title="Order details" text={`Order ID: ${order._id}`}>
        <div className="flex flex-wrap gap-2">
          {order.status === "pending" && (
            <>
              <LinkButton href={`/checkout/${order.listingId}`}>Pay now</LinkButton>
              <ActionButton
                label="Cancel order"
                path={`/orders/mine/${order._id}/cancel`}
                method="PATCH"
                successText="Order cancelled"
                confirm={{ title: "Cancel this order?", text: "You have not paid for it yet, so nothing is charged." }}
              />
            </>
          )}
          {order.status === "shipped" && (
            <ActionButton
              label="Mark as Delivered"
              path={`/orders/mine/${order._id}/delivered`}
              method="PATCH"
              successText="Order marked as delivered"
              variant="default"
            />
          )}
          {order.status === "delivered" && !order.review && <LinkButton href="#review">Leave a Review</LinkButton>}
          {isPaid && <ReceiptButton orders={[order]} />}
          {paidTogether.length > 1 && (
            <ReceiptButton orders={paidTogether} label={`Receipt for all ${paidTogether.length} products`} />
          )}
          {isPaid && !order.refundRequest && <RefundDialog orderId={order._id} />}
        </div>
      </PageTitle>

      <OrderInfo order={order}>
        {order.status === "delivered" && (
          <InfoBox title="Your review" id="review">
            <OrderReview order={order} />
          </InfoBox>
        )}
      </OrderInfo>
    </>
  );
}
