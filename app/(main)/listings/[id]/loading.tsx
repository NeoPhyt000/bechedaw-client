import { Skeleton } from "@/components/ui/skeleton";

export default function ListingLoading() {
  return (
    <main role="status" aria-label="Loading listing" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <Skeleton className="mb-5 h-5 w-40" />
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <Skeleton className="aspect-4/3 rounded-xl" />
        <Skeleton className="h-112 rounded-xl" />
      </div>
    </main>
  );
}
