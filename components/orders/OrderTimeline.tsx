import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDateTime } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const texts: Record<OrderStatus, string> = {
  pending: "Order placed, waiting for payment",
  confirmed: "Payment received",
  shipped: "The seller sent the product",
  delivered: "The product arrived",
  cancelled: "The order was cancelled",
  refunded: "The money was sent back",
};

// Every status change of an order, the oldest first.
export function OrderTimeline({ order }: { order: Order }) {
  const steps = order.history ?? [{ status: order.status, date: order.createdAt }];

  return (
    <ol className="space-y-5 border-l pl-5">
      {steps.map((step) => (
        <li key={step.status} className="relative">
          <span className="absolute top-1.5 -left-6.5 size-3 rounded-full bg-primary" aria-hidden="true" />
          <StatusBadge status={step.status} />
          <p className="mt-1 text-sm">{texts[step.status]}</p>
          <p className="text-xs text-muted-foreground">{formatDateTime(step.date)}</p>
        </li>
      ))}
    </ol>
  );
}
