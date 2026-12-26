import { cache } from "react";
import type { ListingFilters } from "@/lib/listing-url";
import type { Category, Listing, ListingPage, Review, SellerRating } from "@/lib/types";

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

export function getTestimonials(): Promise<Review[]> {
  return getPublicData("/reviews/testimonials");
}

export function getSellerReviews(sellerId: string): Promise<SellerRating> {
  return getPublicData(`/reviews/seller/${sellerId}`);
}

export function searchListings(filters: ListingFilters): Promise<ListingPage> {
  return getPublicData(`/listings?${new URLSearchParams(filters)}`);
}

// Returns null when the listing does not exist or is not public.
// cache() means the page and its title share one request.
export const getListing = cache(async (id: string): Promise<Listing | null> => {
  const response = await fetch(`${apiUrl}/api/v1/listings/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (response.status === 404 || response.status === 400) return null;
  if (!response.ok) throw new Error("Could not load this listing.");

  const result = await response.json();
  return result.data;
});
