import { ProductCell } from "@/components/orders/ProductCell";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

type Props = { orders: Order[]; person: "buyer" | "seller" };

// The purchases or sales of one account. "person" is who the admin sees on the other side.
export function AccountOrdersTable({ orders, person }: Props) {
  if (orders.length === 0) return <StatusMessage title="Nothing here yet" text="Orders will appear here." />;

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Product and order ID</TableHead>
            <TableHead>{person === "buyer" ? "Buyer" : "Seller"}</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Order</TableHead>
            <TableHead className="pr-4">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order._id}>
              <TableCell className="pl-4">
                <ProductCell order={order} />
              </TableCell>
              <TableCell>{order[person]?.name}</TableCell>
              <TableCell>{formatPrice(order.amount)}</TableCell>
              <TableCell>
                <StatusBadge status={order.paymentStatus} />
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell className="pr-4">{formatDate(order.createdAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
