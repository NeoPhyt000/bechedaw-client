import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryGrid, CategoryGridSkeleton } from "@/components/shared/CategoryGrid";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "Categories | Bechedaw.com" };

export default function CategoriesPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Categories" text="Pick a category to see the products people are selling." />
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <Suspense fallback={<CategoryGridSkeleton />}>
          <CategoryGrid />
        </Suspense>
      </div>
    </main>
  );
}
