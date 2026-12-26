import type { Metadata } from "next";
import { CategoriesTable } from "@/components/dashboard/CategoriesTable";
import { CategoryDialog } from "@/components/dashboard/CategoryDialog";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { requireRole } from "@/lib/session";
import type { Category } from "@/lib/types";

export const metadata: Metadata = { title: "Manage Categories | Bechedaw.com" };

export default async function ManageCategoriesPage() {
  await requireRole("admin");
  const categories: Category[] = await serverFetch("/categories/all");

  return (
    <>
      <PageTitle title="Manage categories" text="Sellers can only choose categories that are active.">
        <CategoryDialog />
      </PageTitle>
      {categories.length === 0 ? (
        <StatusMessage title="No categories yet" text="Add the first one so sellers can create listings." />
      ) : (
        <CategoriesTable categories={categories} />
      )}
    </>
  );
}
