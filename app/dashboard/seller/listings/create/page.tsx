import type { Metadata } from "next";
import { ListingForm } from "@/components/dashboard/ListingForm";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { getCategories } from "@/lib/api/public";
import { requireApprovedSeller } from "@/lib/session";

export const metadata: Metadata = { title: "Create Listing | Bechedaw.com" };

export default async function CreateListingPage() {
  await requireApprovedSeller();
  const categories = await getCategories();

  return (
    <>
      <PageTitle title="Create a listing" text="An admin checks it before buyers can see it." />
      <ListingForm categories={categories} />
    </>
  );
}
