import Image from "next/image";
import Link from "next/link";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

// One product in the cart. A sold product stays until the buyer removes it.
export function CartItem({ listing }: { listing: Listing }) {
  const isSold = listing.status === "sold";

  return (
    <li className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src={listing.images[0]} alt="" fill sizes="80px" className={isSold ? "object-cover opacity-50" : "object-cover"} />
      </div>
      <div className="min-w-40 flex-1">
        <Link href={`/listings/${listing._id}`} className="font-medium wrap-anywhere hover:text-primary hover:underline">
          {listing.title}
        </Link>
        {listing.seller && (
          <p className="mt-0.5 text-sm wrap-anywhere text-muted-foreground">
            Sold by {listing.seller.businessName || listing.seller.name}
          </p>
        )}
        {isSold ? (
          <p className="mt-1 text-sm font-medium text-destructive">Somebody else bought this product</p>
        ) : (
          <p className="mt-1 font-semibold text-primary">{formatPrice(listing.price)}</p>
        )}
      </div>
      <ActionButton label="Remove" path={`/cart/${listing._id}`} method="DELETE" successText="Removed from your cart" />
    </li>
  );
}
