"use client";

import { ShoppingCartIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";

type Props = { listingId: string; isLoggedIn: boolean };

export function AddToCartButton({ listingId, isLoggedIn }: Props) {
  const router = useRouter();
  const [isWorking, setIsWorking] = useState(false);

  async function handleClick() {
    if (!isLoggedIn) {
      router.push(`/login?next=/listings/${listingId}`);
      return;
    }

    setIsWorking(true);
    try {
      await apiFetch(`/cart/${listingId}`, { method: "PUT" });
      toast.success("Added to your cart");
      router.refresh(); // updates the number in the navbar, and this button becomes "View cart"
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    }
    setIsWorking(false);
  }

  return (
    <Button variant="outline" disabled={isWorking} onClick={handleClick} className="mt-3 h-12 w-full text-base">
      <ShoppingCartIcon className="size-5" /> Add to Cart
    </Button>
  );
}
