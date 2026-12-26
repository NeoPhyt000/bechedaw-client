"use client";

import { useEffect } from "react";

// Counts one view when the page is really opened. Refreshing in the same tab does not count again.
export function ViewCounter({ listingId }: { listingId: string }) {
  useEffect(() => {
    const key = `viewed-${listingId}`;
    if (sessionStorage.getItem(key)) return;

    sessionStorage.setItem(key, "yes");
    // A missed view is not important, so errors are ignored.
    fetch(`/api/v1/listings/${listingId}/view`, { method: "POST" }).catch(() => {});
  }, [listingId]);

  return null;
}
