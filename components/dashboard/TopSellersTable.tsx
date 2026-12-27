import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatPrice } from "@/lib/format";
import type { AdminStats } from "@/lib/types";

export function TopSellersTable({ sellers }: { sellers: AdminStats["topSellers"] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Seller</TableHead>
            <TableHead className="text-right">Listings</TableHead>
            <TableHead className="text-right">Paid orders</TableHead>
            <TableHead className="pr-4 text-right">Revenue</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sellers.map((seller) => (
            <TableRow key={seller._id}>
              <TableCell className="max-w-60 truncate pl-4">
                <Link href={`/dashboard/admin/users/${seller._id}`} className="font-medium hover:text-primary hover:underline">
                  {seller.name}
                </Link>
              </TableCell>
              <TableCell className="text-right tabular-nums">{seller.listings}</TableCell>
              <TableCell className="text-right tabular-nums">{seller.orders}</TableCell>
              <TableCell className="pr-4 text-right tabular-nums">{formatPrice(seller.revenue)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
