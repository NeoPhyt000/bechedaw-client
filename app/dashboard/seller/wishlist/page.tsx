import type { Metadata } from "next";
import { Wishlist } from "@/components/listings/Wishlist";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Wishlist | Bechedaw.com" };

export default async function SellerWishlistPage() {
  await requireRole("seller");
  return <Wishlist />;
}
