import { Suspense } from "react";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PopularCategories, PopularCategoriesSkeleton } from "@/components/home/PopularCategories";
import { Section } from "@/components/home/Section";
import { SellBanner } from "@/components/home/SellBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ListingGridSkeleton } from "@/components/listings/ListingGrid";
import { getSellLink } from "@/lib/dashboard-links";
import { getUser } from "@/lib/session";

export default async function HomePage() {
  const user = await getUser();
  const sellLink = getSellLink(user);

  return (
    <main>
      <Hero sellLink={sellLink} />

      <Section title="Popular categories" link={{ href: "/categories", label: "All categories" }}>
        <Suspense fallback={<PopularCategoriesSkeleton />}>
          <PopularCategories />
        </Suspense>
      </Section>

      <Section title="Featured listings" link={{ href: "/listings", label: "Browse all" }}>
        <Suspense fallback={<ListingGridSkeleton />}>
          <FeaturedListings />
        </Suspense>
      </Section>

      <WhyChoose />

      <Section title="How Bechedaw.com works">
        <HowItWorks />
      </Section>

      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>

      <SellBanner sellLink={sellLink} />
    </main>
  );
}
