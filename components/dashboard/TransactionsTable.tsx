import Link from "next/link";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Payment } from "@/lib/types";

export function TransactionsTable({ payments }: { payments: Payment[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Transaction and order ID</TableHead>
            <TableHead>Buyer</TableHead>
            <TableHead>Seller</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-4">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment._id}>
              <TableCell className="pl-4 whitespace-normal">
                <div className="w-72 text-sm wrap-anywhere">
                  <p className="font-medium">{payment.transactionId}</p>
                  <Link
                    href={`/dashboard/admin/orders/${payment.orderId}`}
                    className="text-xs text-primary hover:underline"
                  >
                    Order {payment.orderId}
                  </Link>
                </div>
              </TableCell>
              <TableCell className="max-w-32 truncate">{payment.buyer?.name}</TableCell>
              <TableCell className="max-w-32 truncate">{payment.seller?.name}</TableCell>
              <TableCell>{formatPrice(payment.amount)}</TableCell>
              <TableCell className="capitalize">{payment.method}</TableCell>
              <TableCell>
                <StatusBadge status={payment.status} />
              </TableCell>
              <TableCell className="pr-4">{formatDate(payment.createdAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
