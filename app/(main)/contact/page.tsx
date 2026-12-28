import { MailIcon, MapPinIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "Contact | Bechedaw.com" };

const questions = [
  {
    question: "How do I start selling?",
    answer: "Register and choose “I want to Sell”. You can create listings after an admin approves your account.",
  },
  {
    question: "Why can't I see my new listing?",
    answer: "An admin checks every new listing first. It appears on the marketplace after it is approved.",
  },
  {
    question: "How do I pay for a product?",
    answer: "Open the product, click Buy Now and pay by card through Stripe. To buy several products with one payment, add them to your cart.",
  },
  {
    question: "Who can leave a review?",
    answer: "Only a buyer whose order was delivered, and only once for each order.",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Contact us" text="Questions about an order, a listing or your account? Send us an email." />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_1.6fr] lg:py-16">
        <address className="space-y-5 self-start rounded-xl border bg-card p-6 not-italic">
          <div className="flex gap-3">
            <MailIcon className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="min-w-0">
              <h2 className="font-semibold">Email</h2>
              <a href="mailto:support@bechedaw.com" className="wrap-anywhere text-primary underline">
                support@bechedaw.com
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <h2 className="font-semibold">Location</h2>
              <p className="text-muted-foreground">Dhaka, Bangladesh</p>
            </div>
          </div>
          <p className="border-t pt-5 text-sm text-muted-foreground">
            Writing about an order? Include the order ID, so we can find it faster.
          </p>
        </address>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Common questions</h2>
          <dl className="mt-4 divide-y border-y">
            {questions.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="font-semibold">{item.question}</dt>
                <dd className="mt-1.5 text-muted-foreground">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
