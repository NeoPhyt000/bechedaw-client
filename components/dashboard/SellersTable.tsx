import { ActionButton } from "@/components/dashboard/ActionButton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { UserCell } from "@/components/shared/UserCell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Seller } from "@/lib/types";

export function SellersTable({ sellers }: { sellers: Seller[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Seller</TableHead>
            <TableHead>Business</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Listings</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sellers.map((seller) => (
            <TableRow key={seller._id}>
              <TableCell className="pl-4">
                <UserCell name={seller.name} text={seller.email} image={seller.profileImage} />
              </TableCell>
              <TableCell className="max-w-48 truncate">{seller.businessName || "Not given"}</TableCell>
              <TableCell>
                <StatusBadge status={seller.sellerStatus} />
              </TableCell>
              <TableCell>{seller.totalListings}</TableCell>
              <TableCell>{formatDate(seller.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end">
                  {seller.sellerStatus === "approved" ? (
                    <ActionButton
                      label="Suspend"
                      path={`/sellers/${seller._id}/status`}
                      method="PATCH"
                      body={{ status: "rejected" }}
                      successText="Seller suspended"
                      confirm={{
                        title: "Suspend this seller?",
                        text: `${seller.name} cannot sell anymore, and their active listings go back to pending.`,
                      }}
                    />
                  ) : (
                    <ActionButton
                      label="Approve"
                      path={`/sellers/${seller._id}/status`}
                      method="PATCH"
                      body={{ status: "approved" }}
                      successText="Seller approved"
                    />
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
