"use client";

import { useRouter } from "next/navigation";
import { getListingUrl, type ListingFilters } from "@/lib/listing-url";

// Changing the order opens the first page again.
export function SortSelect({ filters }: { filters: ListingFilters }) {
  const router = useRouter();

  function handleChange(sort: string) {
    const newFilters = { ...filters, sort };
    delete newFilters.page;
    router.push(getListingUrl(newFilters));
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="hidden text-muted-foreground sm:inline">Sort by</span>
      <select
        aria-label="Sort listings"
        value={filters.sort ?? "newest"}
        onChange={(event) => handleChange(event.target.value)}
        className="h-10 rounded-lg border border-input bg-card px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
      >
        <option value="newest">Newest first</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
        <option value="popular">Most viewed</option>
      </select>
    </label>
  );
}
