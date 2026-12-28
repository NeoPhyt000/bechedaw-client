import { OrderSummary } from "@/components/checkout/OrderSummary";
import { SellerCard } from "@/components/listings/SellerCard";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { InfoBox } from "@/components/shared/InfoBox";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Order } from "@/lib/types";

type Props = { order: Order; children?: React.ReactNode };

const refundTexts = {
  pending: "Refund requested, waiting for an admin.",
  approved: "Refund approved.",
  declined: "Refund request declined.",
};

// Everything about one order. The buyer and the admin see the same information.
// The children are shown below the timeline.
export function OrderInfo({ order, children }: Props) {
  const { listing, seller, payment, refundRequest, shippingAddress } = order;

  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <div className="space-y-6">
        {listing && (
          <OrderSummary
            items={[{ id: order._id, title: listing.title, image: listing.images[0], amount: order.amount }]}
          />
        )}

        <InfoBox title="Payment">
          <StatusBadge status={order.paymentStatus} />
          {payment && (
            <p className="mt-3 text-sm wrap-anywhere text-muted-foreground">
              Paid with Stripe. Transaction ID: {payment.transactionId}
            </p>
          )}
          {refundRequest && (
            <div className="mt-4 rounded-lg bg-muted px-4 py-3 text-sm">
              <p className="font-medium">{refundTexts[refundRequest.status]}</p>
              <p className="mt-1 wrap-anywhere whitespace-pre-line">{refundRequest.reason}</p>
            </div>
          )}
        </InfoBox>

        <InfoBox title="Delivery address">
          <address className="text-sm leading-relaxed wrap-anywhere not-italic">
            {shippingAddress.name}
            <br />
            {shippingAddress.phone}
            <br />
            {shippingAddress.address}
          </address>
        </InfoBox>
      </div>

      <div className="space-y-6">
        <InfoBox title="Order timeline">
          <OrderTimeline order={order} />
        </InfoBox>
        {children}
        {seller && (
          <InfoBox title="Seller">
            <SellerCard seller={seller} />
          </InfoBox>
        )}
      </div>
    </div>
  );
}
