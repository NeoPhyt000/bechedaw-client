import type { Listing, SessionUser } from "@/lib/types";

export function isInWishlist(listing: Listing, user: SessionUser | null) {
  return Boolean(user?.wishlist?.includes(listing._id));
}

// Visitors see the heart too, and it leads them to the login page.
export function canSave(listing: Listing, user: SessionUser | null) {
  if (listing.status !== "approved" || user?.role === "admin") return false;
  return !user || user.id !== listing.seller?._id;
}
