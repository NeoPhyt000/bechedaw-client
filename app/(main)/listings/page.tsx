import type { Metadata } from "next";
import { Suspense } from "react";
import { FilterForm } from "@/components/listings/FilterForm";
import { ListingGridSkeleton } from "@/components/listings/ListingGrid";
import { MobileFilters } from "@/components/listings/MobileFilters";
import { SearchResults } from "@/components/listings/SearchResults";
import { SortSelect } from "@/components/listings/SortSelect";
import { getCategories } from "@/lib/api/public";
import { readFilters } from "@/lib/listing-url";

export const metadata: Metadata = { title: "Browse Listings | Bechedaw.com" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ListingsPage({ searchParams }: Props) {
  const filters = readFilters(await searchParams);
  // Without categories the page still works, so an error here is not a big problem.
  const categories = await getCategories().catch(() => []);
  const category = categories.find((item) => item._id === filters.category);

  // A new key resets the form and shows the skeleton again when the search changes.
  const searchKey = JSON.stringify(filters);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight wrap-anywhere sm:text-3xl">
          {filters.search ? `Results for "${filters.search}"` : (category?.name ?? "Browse listings")}
        </h1>
        <div className="flex gap-2">
          <MobileFilters key={searchKey} categories={categories} filters={filters} />
          <SortSelect filters={filters} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside aria-label="Filters" className="hidden self-start rounded-xl border bg-card p-4 lg:block">
          <FilterForm key={searchKey} categories={categories} filters={filters} />
        </aside>
        <section aria-label="Results" className="min-w-0">
          <Suspense key={searchKey} fallback={<ListingGridSkeleton count={6} columns={3} />}>
            <SearchResults filters={filters} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
