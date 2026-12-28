import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { serverFetch } from "@/lib/api/server";
import type { Listing, Profile } from "@/lib/types";

// The delivery form and the summary. "Buy Now" sends one product here, and the cart sends all of its products.
export async function CheckoutView({ listings }: { listings: Listing[] }) {
  const profile: Profile = await serverFetch("/users/me");

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
        <CheckoutForm
          listingIds={listings.map((listing) => listing._id)}
          defaultValues={{ name: profile.name, phone: profile.phone ?? "", address: profile.address ?? "" }}
        />
        <div>
          <OrderSummary
            items={listings.map((listing) => ({
              id: listing._id,
              title: listing.title,
              image: listing.images[0],
              amount: listing.price,
            }))}
          />
          <p className="mt-3 text-sm text-muted-foreground">You pay by card on the secure Stripe page.</p>
        </div>
      </div>
    </main>
  );
}
