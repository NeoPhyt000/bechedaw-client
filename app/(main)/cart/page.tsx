import type { Metadata } from "next";
import { CartItem } from "@/components/cart/CartItem";
import { LinkButton } from "@/components/shared/LinkButton";
import { StatusMessage } from "@/components/shared/StatusMessage";
import { serverFetch } from "@/lib/api/server";
import { getAvailable } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { requireBuyer } from "@/lib/session";
import type { Listing } from "@/lib/types";

export const metadata: Metadata = { title: "Cart | Bechedaw.com" };

export default async function CartPage() {
  await requireBuyer("/cart");

  const listings: Listing[] = await serverFetch("/cart");
  const available = getAvailable(listings);
  const total = available.reduce((sum, listing) => sum + listing.price, 0);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Your cart</h1>

      {listings.length === 0 ? (
        <div className="space-y-5 text-center">
          <StatusMessage title="Your cart is empty" text="Press Add to Cart on a product to buy it together with others." />
          <LinkButton href="/listings">Browse listings</LinkButton>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y rounded-xl border bg-card">
            {listings.map((listing) => (
              <CartItem key={listing._id} listing={listing} />
            ))}
          </ul>

          <section className="rounded-xl border bg-card p-5 sm:p-6">
            <p className="flex justify-between font-semibold">
              <span>
                Total ({available.length} {available.length === 1 ? "product" : "products"})
              </span>
              <span className="text-primary">{formatPrice(total)}</span>
            </p>
            {available.length > 0 && (
              <LinkButton href="/checkout" className="mt-5 h-12 w-full text-base">
                Checkout
              </LinkButton>
            )}
            <LinkButton href="/listings" variant="outline" className="mt-3 h-12 w-full text-base">
              Continue shopping
            </LinkButton>
          </section>
        </div>
      )}
    </main>
  );
}
