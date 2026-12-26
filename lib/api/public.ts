import type { ListingFilters } from "@/lib/listing-url";
import type { Category, Listing, ListingPage } from "@/lib/types";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

// Use these functions only in server components. They need no login.
async function getPublicData(path: string) {
  const response = await fetch(`${apiUrl}/api/v1${path}`, { cache: "no-store" });
  const result = await response.json();

  if (!response.ok) throw new Error(result.message ?? "Something went wrong.");
  return result.data;
}

export function getCategories(): Promise<Category[]> {
  return getPublicData("/categories");
}

export function getFeaturedListings(): Promise<Listing[]> {
  return getPublicData("/listings/featured");
}

export function searchListings(filters: ListingFilters): Promise<ListingPage> {
  return getPublicData(`/listings?${new URLSearchParams(filters)}`);
}
