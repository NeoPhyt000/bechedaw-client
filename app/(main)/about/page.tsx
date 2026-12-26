import type { Metadata } from "next";
import Image from "next/image";
import { WhyChoose } from "@/components/home/WhyChoose";
import { LinkButton } from "@/components/shared/LinkButton";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = { title: "About Us | Bechedaw.com" };

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="A safer place to buy and sell used goods"
        text="Bechedaw.com is a community marketplace where people sell things they no longer need and find affordable second-hand products."
      />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div className="relative aspect-10/7 overflow-hidden rounded-2xl">
          <Image
            src="/images/hero-sofa.jpg"
            alt="Green velvet sofa in a bright room"
            fill
            sizes="(min-width: 1024px) 540px, 92vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Why we built it</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Most second-hand deals happen in social media groups. It is hard to know who the seller is, hard to
              search for one product at the right price, and risky to send money.
            </p>
            <p>
              Bechedaw brings all of it to one place. We check sellers and listings first, you search with real
              filters, and you pay online instead of sending money to a stranger.
            </p>
          </div>
          <LinkButton href="/listings" className="mt-6 h-12 px-6 text-base">
            Explore Listings
          </LinkButton>
        </div>
      </section>

      <WhyChoose />
    </main>
  );
}
