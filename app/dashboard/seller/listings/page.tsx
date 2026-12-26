import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SellerListingsTable } from "@/components/dashboard/SellerListingsTable";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { requireApprovedSeller } from "@/lib/session";
import type { Listing } from "@/lib/types";

export const metadata: Metadata = { title: "My Listings | Bechedaw.com" };

export default async function MyListingsPage() {
  await requireApprovedSeller();
  const listings: Listing[] = await serverFetch("/listings/mine");

  return (
    <>
      <PageTitle title="My listings" text="New listings appear on the marketplace after an admin approves them.">
        <LinkButton href="/dashboard/seller/listings/create" className="h-10 px-4">
          Create listing
        </LinkButton>
      </PageTitle>
      {listings.length === 0 ? (
        <StatusMessage title="You have no listings yet" text="Create your first one to start selling." />
      ) : (
        <SellerListingsTable listings={listings} />
      )}
    </>
  );
}
