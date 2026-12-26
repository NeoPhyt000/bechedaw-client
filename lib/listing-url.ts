// The search options that can be in the URL of the browse page.
export const filterNames = [
  "search",
  "category",
  "condition",
  "location",
  "minPrice",
  "maxPrice",
  "sort",
  "page",
] as const;

export type ListingFilters = Partial<Record<(typeof filterNames)[number], string>>;

// Keeps only the options we know, and drops empty ones.
export function readFilters(params: Record<string, string | string[] | undefined>) {
  const filters: ListingFilters = {};
  for (const name of filterNames) {
    const value = params[name];
    if (typeof value === "string" && value.trim()) filters[name] = value.trim();
  }
  return filters;
}

// Example: getListingUrl({ search: "iphone", page: "2" }) gives "/listings?search=iphone&page=2"
export function getListingUrl(filters: ListingFilters) {
  const query = new URLSearchParams(filters).toString();
  return query ? `/listings?${query}` : "/listings";
}
