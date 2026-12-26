import { notFound } from "next/navigation";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SellerCard } from "@/components/listings/SellerCard";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { OrderReview } from "@/components/reviews/OrderReview";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { serverFetch } from "@/lib/api/server";
import type { Order } from "@/lib/types";

const boxStyle = "rounded-xl border bg-card p-5 sm:p-6";

// The full order page. Buyers and sellers use the same one.
export async function BuyerOrderDetails({ id }: { id: string }) {
  // A wrong id in the URL shows the 404 page.
  if (!/^[0-9a-f]{24}$/i.test(id)) notFound();
  const order: Order | null = await serverFetch(`/orders/mine/${id}`, { allowNotFound: true });
  if (!order) notFound();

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
        </div>
      </PageTitle>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          {order.listing && (
            <OrderSummary title={order.listing.title} image={order.listing.images[0]} amount={order.amount} />
          )}

          <section className={boxStyle}>
            <h2 className="mb-4 text-lg font-semibold">Payment</h2>
            <StatusBadge status={order.paymentStatus} />
            {order.payment && (
              <p className="mt-3 text-sm wrap-anywhere text-muted-foreground">
                Paid with Stripe. Transaction ID: {order.payment.transactionId}
              </p>
            )}
          </section>

          <section className={boxStyle}>
            <h2 className="mb-4 text-lg font-semibold">Delivery address</h2>
            <address className="text-sm leading-relaxed wrap-anywhere not-italic">
              {order.shippingAddress.name}
              <br />
              {order.shippingAddress.phone}
              <br />
              {order.shippingAddress.address}
            </address>
          </section>
        </div>

        <div className="space-y-6">
          <section className={boxStyle}>
            <h2 className="mb-5 text-lg font-semibold">Order timeline</h2>
            <OrderTimeline order={order} />
          </section>

          {order.status === "delivered" && (
            <section id="review" className={`scroll-mt-20 ${boxStyle}`}>
              <h2 className="mb-4 text-lg font-semibold">Your review</h2>
              <OrderReview order={order} />
            </section>
          )}

          {order.seller && (
            <section className={boxStyle}>
              <h2 className="mb-4 text-lg font-semibold">Seller</h2>
              <SellerCard seller={order.seller} />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
