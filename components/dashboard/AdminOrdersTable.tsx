import { ProductCell } from "@/components/orders/ProductCell";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

export function AdminOrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Product and order ID</TableHead>
            <TableHead>Buyer</TableHead>
            <TableHead>Seller</TableHead>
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
                {order.refundRequest?.status === "pending" && (
                  <p className="mt-1 text-xs font-medium text-destructive">Refund requested</p>
                )}
              </TableCell>
              <TableCell className="max-w-32 truncate">{order.buyer?.name}</TableCell>
              <TableCell className="max-w-32 truncate">{order.seller?.name}</TableCell>
              <TableCell>{formatPrice(order.amount)}</TableCell>
              <TableCell>
                <StatusBadge status={order.paymentStatus} />
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell>{formatDate(order.createdAt)}</TableCell>
              <TableCell className="pr-4 text-right">
                <LinkButton href={`/dashboard/admin/orders/${order._id}`} variant="outline">
                  View
                </LinkButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
