import { MapPinIcon } from "lucide-react";
import Image from "next/image";
import { WishlistButton } from "@/components/listings/WishlistButton";
import { LinkButton } from "@/components/shared/LinkButton";
import { conditionLabels, formatPrice } from "@/lib/format";
import type { Listing, SessionUser } from "@/lib/types";

type Props = { listing: Listing; user: SessionUser | null };

export function ListingCard({ listing, user }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-card px-2.5 py-0.5 text-xs font-medium">
          {listing.status === "sold" ? "Sold" : conditionLabels[listing.condition]}
        </span>
        <WishlistButton listing={listing} user={user} />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-lg font-bold text-primary">{formatPrice(listing.price)}</p>
        <h3 className="mt-0.5 line-clamp-1 font-medium">{listing.title}</h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm wrap-anywhere text-muted-foreground">{listing.description}</p>

        <div className="mt-3 mb-4 flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span className="flex min-w-0 items-center gap-1">
            <MapPinIcon className="size-4 shrink-0" />
            <span className="truncate">{listing.location}</span>
          </span>
          <span className="max-w-1/2 truncate">{listing.category?.name}</span>
        </div>

        <LinkButton
          href={`/listings/${listing._id}`}
          variant="outline"
          className="mt-auto w-full"
          aria-label={`View details of ${listing.title}`}
        >
          View Details
        </LinkButton>
      </div>
    </article>
  );
}
