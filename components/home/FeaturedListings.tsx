import { ListingGrid } from "@/components/listings/ListingGrid";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { getFeaturedListings } from "@/lib/api/public";

export async function FeaturedListings() {
  const listings = await getFeaturedListings().catch(() => null);

  if (!listings) {
    return <StatusMessage title="Listings could not be loaded" text="Please refresh the page in a moment." />;
  }
  if (listings.length === 0) {
    return <StatusMessage title="No featured listings yet" text="Check back soon for hand-picked products." />;
  }

  return <ListingGrid listings={listings} />;
}
