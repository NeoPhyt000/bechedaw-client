import Image from "next/image";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { ListingPreview } from "@/components/dashboard/ListingPreview";
import { ListingStatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

// Which buttons the admin gets depends on the listing's status.
function ListingActions({ listing }: { listing: Listing }) {
  const path = `/listings/admin/${listing._id}`;

  return (
    <div className="flex justify-end gap-2">
      <ListingPreview listing={listing} />
      {(listing.status === "pending" || listing.status === "rejected") && (
        <ActionButton
          label="Approve"
          variant="default"
          path={`${path}/status`}
          method="PATCH"
          body={{ status: "approved" }}
          successText="Listing approved"
        />
      )}
      {listing.status === "pending" && (
        <ActionButton
          label="Reject"
          path={`${path}/status`}
          method="PATCH"
          body={{ status: "rejected" }}
          successText="Listing rejected"
        />
      )}
      {listing.status === "approved" && (
        <ActionButton
          label={listing.isFeatured ? "Unfeature" : "Feature"}
          path={`${path}/featured`}
          method="PATCH"
          body={{ isFeatured: !listing.isFeatured }}
          successText={listing.isFeatured ? "Listing is no longer featured" : "Listing featured"}
        />
      )}
      <ActionButton
        label="Remove"
        path={path}
        method="DELETE"
        successText="Listing removed"
        confirm={{
          title: "Remove this listing?",
          text: `"${listing.title}" will be removed from the marketplace. Old orders are not affected.`,
        }}
      />
    </div>
  );
}

export function AdminListingsTable({ listings }: { listings: Listing[] }) {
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
                <div className="flex w-60 items-center gap-3">
                  <Image
                    src={listing.images[0]}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{listing.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {listing.seller?.name}
                      {listing.isFeatured && ", featured"}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>{formatPrice(listing.price)}</TableCell>
              <TableCell>
                <ListingStatusBadge status={listing.status} />
              </TableCell>
              <TableCell>{listing.views}</TableCell>
              <TableCell>{formatDate(listing.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <ListingActions listing={listing} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
