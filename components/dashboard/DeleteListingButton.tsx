"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/dashboard/ConfirmButton";
import { apiFetch } from "@/lib/api/client";

export function DeleteListingButton({ listingId, title }: { listingId: string; title: string }) {
  const router = useRouter();

  async function handleDelete() {
    try {
      await apiFetch(`/listings/${listingId}`, { method: "DELETE" });
      toast.success("Listing deleted");
      router.refresh(); // loads the table again
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete the listing.");
    }
  }

  return (
    <ConfirmButton
      label="Delete"
      title="Delete this listing?"
      text={`"${title}" will be removed from the marketplace. Old orders are not affected.`}
      onConfirm={handleDelete}
    />
  );
}
