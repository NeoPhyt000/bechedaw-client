import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { serverFetch } from "@/lib/api/server";
import { getAvailable } from "@/lib/cart";
import { requireBuyer } from "@/lib/session";
import type { Listing } from "@/lib/types";

export const metadata: Metadata = { title: "Checkout | Bechedaw.com" };

// The checkout for everything in the cart.
export default async function CartCheckoutPage() {
  await requireBuyer("/checkout");

  const cart: Listing[] = await serverFetch("/cart");
  const available = getAvailable(cart);
  // The cart page explains why there is nothing to buy.
  if (available.length === 0) redirect("/cart");

  return <CheckoutView listings={available} />;
}
