import { CircleCheckIcon, ClockIcon, Undo2Icon } from "lucide-react";
import type { Metadata } from "next";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { LinkButton } from "@/components/shared/LinkButton";
import { serverFetch } from "@/lib/api/server";
import { getOrdersPath } from "@/lib/dashboard-links";
import { requireBuyer } from "@/lib/session";
import type { Order } from "@/lib/types";

export const metadata: Metadata = { title: "Payment | Bechedaw.com" };

const results = {
  paid: {
    icon: CircleCheckIcon,
    title: "Payment successful",
    text: "Your order is confirmed. The seller will send your product to your address.",
  },
  refunded: {
    icon: Undo2Icon,
    title: "Your money is refunded",
    text: "This order was cancelled. The refund can take a few days to reach your card.",
  },
  unpaid: {
    icon: ClockIcon,
    title: "Payment not confirmed yet",
    text: "If you have already paid, check again in a moment. If not, you can go back to the checkout.",
  },
};

type Props = { params: Promise<{ id: string }> };

// The buyer lands here after the Stripe page. The status comes from our database, not from the URL.
export default async function PaymentResultPage({ params }: Props) {
  const { id } = await params;
  const user = await requireBuyer(`/payment/${id}`);

  const order: Order = await serverFetch(`/orders/mine/${encodeURIComponent(id)}`);
  const isFinished = order.paymentStatus === "paid" || order.paymentStatus === "refunded";
  const result = order.paymentStatus === "failed" ? results.unpaid : results[order.paymentStatus];
  const Icon = result.icon;

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-12 text-center">
      <Icon className="mx-auto size-14 text-primary" />
      <h1 className="mt-4 text-2xl font-bold">{result.title}</h1>
      <p className="mt-2 text-muted-foreground">{result.text}</p>
      <p className="my-6 text-sm wrap-anywhere">
        Order ID: <span className="font-medium">{order._id}</span>
      </p>

      {order.listing && (
        <OrderSummary title={order.listing.title} image={order.listing.images[0]} amount={order.amount} />
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!isFinished && (
          <>
            <ActionButton
              label="Check again"
              path={`/payments/orders/${order._id}/check`}
              method="POST"
              successText="Payment status updated"
            />
            <LinkButton href={`/checkout/${order.listingId}`}>Back to checkout</LinkButton>
          </>
        )}
        {isFinished && (
          <>
            <LinkButton href={`${getOrdersPath(user.role)}/${order._id}`}>View order</LinkButton>
            <LinkButton href="/listings" variant="outline">
              Browse more listings
            </LinkButton>
          </>
        )}
      </div>
    </main>
  );
}
