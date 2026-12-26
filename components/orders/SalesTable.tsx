import { ActionButton } from "@/components/dashboard/ActionButton";
import { ProductCell } from "@/components/orders/ProductCell";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

// The orders a seller received, with the button for the next step.
export function SalesTable({ orders }: { orders: Order[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Product and order ID</TableHead>
            <TableHead>Buyer and delivery address</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Order</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order._id}>
              <TableCell className="pl-4">
                <ProductCell order={order} />
              </TableCell>
              <TableCell className="whitespace-normal">
                <div className="w-44 text-sm wrap-anywhere">
                  <p className="font-medium">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.phone}</p>
                  <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                </div>
              </TableCell>
              <TableCell>{formatPrice(order.amount)}</TableCell>
              <TableCell>
                <StatusBadge status={order.paymentStatus} />
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
                {order.refundRequest?.status === "pending" && (
                  <p className="mt-1 text-xs font-medium text-destructive">Refund requested</p>
                )}
              </TableCell>
              <TableCell>{formatDate(order.createdAt)}</TableCell>
              <TableCell className="pr-4 text-right">
                {order.status === "confirmed" && (
                  <ActionButton
                    label="Mark as Shipped"
                    path={`/orders/sales/${order._id}/status`}
                    method="PATCH"
                    body={{ status: "shipped" }}
                    successText="Order marked as shipped"
                    variant="default"
                  />
                )}
                {order.status === "shipped" && (
                  <ActionButton
                    label="Mark as Delivered"
                    path={`/orders/sales/${order._id}/status`}
                    method="PATCH"
                    body={{ status: "delivered" }}
                    successText="Order marked as delivered"
                  />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
