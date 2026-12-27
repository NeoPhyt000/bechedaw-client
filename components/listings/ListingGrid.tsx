import { ListingCard } from "@/components/listings/ListingCard";
import { Skeleton } from "@/components/ui/skeleton";
import { getUser } from "@/lib/session";
import type { Listing } from "@/lib/types";

// The homepage has room for 4 cards in a row. The browse page has 3, because of its filters.
const gridStyles = {
  3: "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
  4: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
};

type Columns = keyof typeof gridStyles;

type Props = { listings: Listing[]; columns?: Columns };

export async function ListingGrid({ listings, columns = 4 }: Props) {
  const user = await getUser(); // to show which listings are already saved

  return (
    <div className={gridStyles[columns]}>
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} user={user} />
      ))}
    </div>
  );
}

// Grey boxes with the same shape as the cards, shown while listings load.
export function ListingGridSkeleton({ count = 4, columns = 4 }: { count?: number; columns?: Columns }) {
  return (
    <div className={gridStyles[columns]} role="status" aria-label="Loading listings">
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
