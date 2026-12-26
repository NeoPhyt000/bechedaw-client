import Image from "next/image";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { LinkButton } from "@/components/shared/LinkButton";
import { ListingStatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

// On small screens the table scrolls sideways inside its box.
export function SellerListingsTable({ listings }: { listings: Listing[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Views</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((listing) => (
            <TableRow key={listing._id}>
              <TableCell className="pl-4">
                <div className="flex w-56 items-center gap-3">
                  <Image
                    src={listing.images[0]}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <span className="truncate font-medium">{listing.title}</span>
                </div>
              </TableCell>
              <TableCell>{formatPrice(listing.price)}</TableCell>
              <TableCell>
                <ListingStatusBadge status={listing.status} />
              </TableCell>
              <TableCell>{listing.views}</TableCell>
              <TableCell>{formatDate(listing.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end gap-2">
                  {listing.status !== "sold" && (
                    <LinkButton href={`/dashboard/seller/listings/${listing._id}/edit`} variant="outline">
                      Edit
                    </LinkButton>
                  )}
                  <ActionButton
                    label="Delete"
                    path={`/listings/${listing._id}`}
                    method="DELETE"
                    successText="Listing deleted"
                    confirm={{
                      title: "Delete this listing?",
                      text: `"${listing.title}" will be removed from the marketplace. Old orders are not affected.`,
                    }}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
