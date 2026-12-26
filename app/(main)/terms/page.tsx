import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "Terms | Bechedaw.com" };

const terms = [
  {
    title: "Your account",
    text: "Give correct information when you register, and keep your password private. You are responsible for what happens in your account.",
  },
  {
    title: "Selling",
    text: "Sellers need admin approval. Describe your product honestly, use real photos of it, and only sell things you own and are allowed to sell. We can reject or remove a listing that breaks these rules.",
  },
  {
    title: "Buying and payment",
    text: "The price on the listing is the price you pay. Payments are handled by Stripe, and an order is confirmed only after the payment is verified.",
  },
  {
    title: "Delivery",
    text: "The seller ships or hands over the product and marks the order as shipped. Mark it as delivered only after you have received it.",
  },
  {
    title: "Refunds",
    text: "If something is wrong with your order, contact us with the order ID. An admin reviews each refund request.",
  },
  {
    title: "Reviews",
    text: "Reviews must be about a real order and written honestly. We can remove abusive or false reviews.",
  },
  {
    title: "Suspended accounts",
    text: "We can suspend or ban an account that is used for fraud, abuse or breaking these terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Terms" text="The rules for buying and selling on Bechedaw.com." />
      <ol className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12">
        {terms.map((term, index) => (
          <li key={term.title}>
            <h2 className="text-lg font-semibold">
              {index + 1}. {term.title}
            </h2>
            <p className="mt-1.5 max-w-prose leading-relaxed text-muted-foreground">{term.text}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
