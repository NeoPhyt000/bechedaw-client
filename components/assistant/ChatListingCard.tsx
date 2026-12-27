import Image from "next/image";
import Link from "next/link";
import { conditionLabels, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

type Props = { listing: Listing; onOpen: () => void };

// A small listing card inside the chat. Its data comes from our database, not from the AI.
export function ChatListingCard({ listing, onOpen }: Props) {
  return (
    <Link
      href={`/listings/${listing._id}`}
      onClick={onOpen}
      className="flex items-center gap-3 rounded-xl border bg-card p-2 transition-colors hover:border-primary"
    >
      <Image
        src={listing.images[0]}
        alt=""
        width={64}
        height={64}
        className="size-16 shrink-0 rounded-lg bg-muted object-cover"
      />
      <span className="min-w-0">
        <span className="block font-bold text-primary">{formatPrice(listing.price)}</span>
        <span className="block truncate font-medium">{listing.title}</span>
        <span className="block truncate text-xs text-muted-foreground">
          {listing.status === "sold" ? "Sold" : conditionLabels[listing.condition]} · {listing.location}
        </span>
      </span>
    </Link>
  );
}
