import Image from "next/image";
import Link from "next/link";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { Skeleton } from "@/components/ui/skeleton";
import { getCategories } from "@/lib/api/public";

const gridStyle = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

export async function CategoryGrid() {
  const categories = await getCategories().catch(() => null);

  if (!categories) {
    return <StatusMessage title="Categories could not be loaded" text="Please refresh the page in a moment." />;
  }
  if (categories.length === 0) {
    return <StatusMessage title="No categories yet" text="They will appear here soon." />;
  }

  return (
    <div className={gridStyle}>
      {categories.map((category) => (
        <Link
          key={category._id}
          href={`/listings?category=${category._id}`}
          className="group overflow-hidden rounded-xl border bg-card transition-shadow outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <div className="relative aspect-4/3 overflow-hidden bg-muted">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <h2 className="text-lg font-semibold group-hover:text-primary">{category.name}</h2>
            <p className="mt-1 line-clamp-2 min-h-10 text-sm wrap-anywhere text-muted-foreground">
              {category.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function CategoryGridSkeleton() {
  return (
    <div className={gridStyle} role="status" aria-label="Loading categories">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-80 rounded-xl" />
      ))}
    </div>
  );
}
