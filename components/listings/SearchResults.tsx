import { ListingGrid } from "@/components/listings/ListingGrid";
import { Pagination } from "@/components/shared/Pagination";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { searchListings } from "@/lib/api/public";
import { getListingUrl, type ListingFilters } from "@/lib/listing-url";

export async function SearchResults({ filters }: { filters: ListingFilters }) {
  const result = await searchListings(filters).catch(() => null);

  if (!result) {
    return <StatusMessage title="Listings could not be loaded" text="Clear the filters, or try again in a moment." />;
  }
  if (result.items.length === 0) {
    return <StatusMessage title="No listings found" text="Try another keyword, or remove some filters." />;
  }

  const { page, total, totalPages } = result.pagination;

  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground">
        {total} {total === 1 ? "listing" : "listings"} found
      </p>
      <ListingGrid listings={result.items} columns={3} />
      <Pagination
        page={page}
        totalPages={totalPages}
        getPageUrl={(number) => getListingUrl({ ...filters, page: String(number) })}
      />
    </>
  );
}
