import type { Listing } from "@/lib/types";

// Sold products can still be in the cart, but nobody can buy them any more.
export function getAvailable(listings: Listing[]) {
  return listings.filter((listing) => listing.status === "approved");
}
