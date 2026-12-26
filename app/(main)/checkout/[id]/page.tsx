import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { getListing } from "@/lib/api/public";
import { serverFetch } from "@/lib/api/server";
import { requireBuyer } from "@/lib/session";
import type { Profile } from "@/lib/types";

export const metadata: Metadata = { title: "Checkout | Bechedaw.com" };

type Props = { params: Promise<{ id: string }> };

export default async function CheckoutPage({ params }: Props) {
  const { id } = await params;
  const user = await requireBuyer(`/checkout/${id}`);

  const listing = await getListing(id);
  if (!listing) notFound();
  // The listing page explains why this product cannot be bought.
  if (listing.status === "sold" || listing.seller?._id === user.id) redirect(`/listings/${id}`);

  const profile: Profile = await serverFetch("/users/me");

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
        <CheckoutForm
          listingId={listing._id}
          defaultValues={{ name: profile.name, phone: profile.phone ?? "", address: profile.address ?? "" }}
        />
        <div>
          <OrderSummary title={listing.title} image={listing.images[0]} amount={listing.price} />
          <p className="mt-3 text-sm text-muted-foreground">You pay by card on the secure Stripe page.</p>
        </div>
      </div>
    </main>
  );
}
