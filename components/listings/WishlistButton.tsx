"use client";

import { HeartIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { canSave, isInWishlist } from "@/lib/wishlist";
import type { Listing, SessionUser } from "@/lib/types";

type Props = {
  listing: Listing;
  user: SessionUser | null;
  showLabel?: boolean; // a wide button with text, for the listing page
};

// The heart that saves a listing. Admins and the seller of the product do not see it.
export function WishlistButton({ listing, user, showLabel = false }: Props) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(isInWishlist(listing, user));
  const [isWorking, setIsWorking] = useState(false);

  // A sold product cannot be saved, but it can still be removed.
  if (!canSave(listing, user) && !isSaved) return null;

  async function handleClick() {
    if (!user) {
      router.push(`/login?next=/listings/${listing._id}`);
      return;
    }

    setIsWorking(true);
    try {
      await apiFetch(`/wishlist/${listing._id}`, { method: isSaved ? "DELETE" : "PUT" });
      setIsSaved(!isSaved);
      toast.success(isSaved ? "Removed from your wishlist" : "Saved to your wishlist");
      router.refresh(); // updates the wishlist page and the other pages
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    }
    setIsWorking(false);
  }

  const heart = <HeartIcon className={`size-5 ${isSaved ? "fill-destructive text-destructive" : ""}`} />;

  if (showLabel) {
    return (
      <Button variant="outline" aria-pressed={isSaved} disabled={isWorking} onClick={handleClick} className="mt-3 h-12 w-full text-base">
        {heart} {isSaved ? "Saved" : "Save for later"}
      </Button>
    );
  }
  return (
    <Button
      variant="outline"
      size="icon-lg"
      aria-label={`Save ${listing.title} to wishlist`}
      aria-pressed={isSaved}
      disabled={isWorking}
      onClick={handleClick}
      className="absolute top-2.5 right-2.5 rounded-full bg-card"
    >
      {heart}
    </Button>
  );
}
