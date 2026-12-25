import Image from "next/image";
import Link from "next/link";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { Skeleton } from "@/components/ui/skeleton";
import { getCategories } from "@/lib/api/public";

const gridStyle = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6";

export async function PopularCategories() {
  const categories = await getCategories().catch(() => null);

  if (!categories) {
    return <StatusMessage title="Categories could not be loaded" text="Please refresh the page in a moment." />;
  }
  if (categories.length === 0) {
    return <StatusMessage title="No categories yet" text="They will appear here soon." />;
  }

  return (
    <div className={gridStyle}>
      {categories.slice(0, 6).map((category) => (
        <Link
          key={category._id}
          href={`/listings?category=${category._id}`}
          className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 170px, (min-width: 640px) 30vw, 45vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <p className="mt-2.5 truncate text-center font-medium transition-colors group-hover:text-primary">
            {category.name}
          </p>
        </Link>
      ))}
    </div>
  );
}

export function PopularCategoriesSkeleton() {
  return (
    <div className={gridStyle} role="status" aria-label="Loading categories">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index}>
          <Skeleton className="aspect-square rounded-xl" />
          <Skeleton className="mx-auto mt-3 h-4 w-20" />
        </div>
      ))}
    </div>
  );
}
