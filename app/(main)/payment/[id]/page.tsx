import { CircleCheckIcon, ClockIcon, Undo2Icon } from "lucide-react";
import type { Metadata } from "next";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { ReceiptButton } from "@/components/receipt/ReceiptButton";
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
  paidMany: {
    icon: CircleCheckIcon,
    title: "Payment successful",
    text: "Your orders are confirmed. Each seller will send their product to your address.",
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

  // A payment from the cart has one order for each product.
  const orders: Order[] = await serverFetch(`/orders/mine/${encodeURIComponent(id)}/together`);
  const isCart = orders.length > 1;
  const paidOrders = orders.filter((order) => order.paymentStatus === "paid");
  const refundedOrders = orders.filter((order) => order.paymentStatus === "refunded");
  const isFinished = paidOrders.length + refundedOrders.length === orders.length;

  let result = results.unpaid;
  if (isFinished && paidOrders.length === 0) result = results.refunded;
  else if (isFinished) result = paidOrders.length > 1 ? results.paidMany : results.paid;
  const Icon = result.icon;

  // When only some products were refunded, the summary shows the ones that were really bought.
  const shownOrders = isFinished && paidOrders.length > 0 ? paidOrders : orders;

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-12 text-center">
      <Icon className="mx-auto size-14 text-primary" />
      <h1 className="mt-4 text-2xl font-bold">{result.title}</h1>
      <p className="mt-2 text-muted-foreground">{result.text}</p>
      {!isCart && (
        <p className="mt-6 text-sm wrap-anywhere">
          Order ID: <span className="font-medium">{id}</span>
        </p>
      )}
      {isFinished && paidOrders.length > 0 && refundedOrders.length > 0 && (
        <p className="mt-6 rounded-lg bg-muted px-4 py-3 text-sm wrap-anywhere">
          Not available any more, so the money is refunded:{" "}
          <span className="font-medium">{refundedOrders.map((order) => order.listing?.title).join(", ")}</span>
        </p>
      )}

      <div className="mt-6">
        <OrderSummary
          items={shownOrders.map((order) => ({
            id: order._id,
            title: order.listing?.title ?? "Product",
            image: order.listing?.images[0] ?? "",
            amount: order.amount,
          }))}
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!isFinished && (
          <>
            <ActionButton
              label="Check again"
              path={`/payments/orders/${id}/check`}
              method="POST"
              successText="Payment status updated"
            />
            <LinkButton href={isCart ? "/cart" : `/checkout/${orders[0].listingId}`}>
              {isCart ? "Back to cart" : "Back to checkout"}
            </LinkButton>
          </>
        )}
        {isFinished && (
          <>
            <LinkButton href={isCart ? getOrdersPath(user.role) : `${getOrdersPath(user.role)}/${id}`}>
              {isCart ? "View orders" : "View order"}
            </LinkButton>
            {paidOrders.length > 0 && <ReceiptButton orders={paidOrders} />}
            <LinkButton href="/listings" variant="outline">
              Browse more listings
            </LinkButton>
          </>
        )}
      </div>
    </main>
  );
}
