import { ProductCell } from "@/components/orders/ProductCell";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

type Props = { orders: Order[]; basePath: string };

// Used on "My Orders" (buyer) and "My Purchases" (seller).
export function BuyerOrdersTable({ orders, basePath }: Props) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Product and order ID</TableHead>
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
              <TableCell>{formatPrice(order.amount)}</TableCell>
              <TableCell>
                <StatusBadge status={order.paymentStatus} />
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell>{formatDate(order.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end gap-2">
                  {order.status === "delivered" && !order.review && (
                    <LinkButton href={`${basePath}/${order._id}#review`}>Review</LinkButton>
                  )}
                  <LinkButton href={`${basePath}/${order._id}`} variant="outline">
                    View
                  </LinkButton>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
