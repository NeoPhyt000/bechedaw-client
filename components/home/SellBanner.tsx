import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";

export function SellBanner({ sellLink }: { sellLink: string }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 lg:py-16">
      <Reveal className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-accent p-8 text-accent-foreground sm:p-12 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Something at home you no longer use?</h2>
          <p className="mt-2 max-w-lg">Add a few photos, set your price, and find it a new owner.</p>
        </div>
        <LinkButton href={sellLink} className="h-12 shrink-0 px-6 text-base">
          Start Selling
        </LinkButton>
      </Reveal>
    </section>
  );
}
