import { PageTitle } from "@/components/dashboard/PageTitle";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import type { Listing } from "@/lib/types";

// The full "Wishlist" page. Buyers and sellers use the same one.
export async function Wishlist() {
  const listings: Listing[] = await serverFetch("/wishlist");

  return (
    <>
      <PageTitle title="Wishlist" text="Products you saved. We tell you when one gets cheaper.">
        <LinkButton href="/listings" variant="outline">
          Browse listings
        </LinkButton>
      </PageTitle>
      {listings.length === 0 ? (
        <StatusMessage title="Your wishlist is empty" text="Press the heart on a product to save it here." />
      ) : (
        <ListingGrid listings={listings} columns={3} />
      )}
    </>
  );
}
