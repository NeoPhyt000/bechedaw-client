import { ListingCard } from "@/components/listings/ListingCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Listing } from "@/lib/types";

const gridStyle = "grid gap-5 sm:grid-cols-2 lg:grid-cols-4";

export function ListingGrid({ listings }: { listings: Listing[] }) {
  return (
    <div className={gridStyle}>
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </div>
  );
}

// Grey boxes with the same shape as the cards, shown while listings load.
export function ListingGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={gridStyle} role="status" aria-label="Loading listings">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-xl border bg-card">
          <Skeleton className="aspect-4/3 rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
