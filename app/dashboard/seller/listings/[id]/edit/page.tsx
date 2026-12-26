import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingForm } from "@/components/dashboard/ListingForm";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { getCategories } from "@/lib/api/public";
import { serverFetch } from "@/lib/api/server";
import { requireApprovedSeller } from "@/lib/session";
import type { Listing } from "@/lib/types";

export const metadata: Metadata = { title: "Edit Listing | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

export default async function EditListingPage({ params }: Props) {
  await requireApprovedSeller();
  const { id } = await params;

  // The server returns only the seller's own listings, so another seller's id is not found here.
  const [listings, categories] = await Promise.all([serverFetch("/listings/mine"), getCategories()]);
  const listing = (listings as Listing[]).find((item) => item._id === id);
  if (!listing) notFound();

  if (listing.status === "sold") {
    return <PageTitle title="This listing is sold" text="A sold listing cannot be edited." />;
  }

  return (
    <>
      <PageTitle
        title="Edit listing"
        text="Changing only the price is instant. Any other change needs admin approval again."
      />
      <ListingForm categories={categories} listing={listing} />
    </>
  );
}
