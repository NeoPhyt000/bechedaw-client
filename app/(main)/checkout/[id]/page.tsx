import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { getListing } from "@/lib/api/public";
import { requireBuyer } from "@/lib/session";

export const metadata: Metadata = { title: "Checkout | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

// The checkout for one product, from the "Buy Now" button.
export default async function CheckoutPage({ params }: Props) {
  const { id } = await params;
  const user = await requireBuyer(`/checkout/${id}`);

  const listing = await getListing(id);
  if (!listing) notFound();
  // The listing page explains why this product cannot be bought.
  if (listing.status === "sold" || listing.seller?._id === user.id) redirect(`/listings/${id}`);

  return <CheckoutView listings={[listing]} />;
}
