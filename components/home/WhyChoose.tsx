import { BotIcon, ClipboardCheckIcon, LockIcon, ShieldCheckIcon, StarIcon } from "lucide-react";

const benefits = [
  { icon: ShieldCheckIcon, title: "Verified Sellers", text: "An admin approves every seller before they can list a product." },
  { icon: ClipboardCheckIcon, title: "Moderated Listings", text: "Each listing is checked before it appears on the marketplace." },
  { icon: LockIcon, title: "Secure Payments", text: "Stripe handles your card. We never see or store the number." },
  { icon: StarIcon, title: "Community Reviews", text: "Only people who received an order can review its seller." },
  { icon: BotIcon, title: "AI Shopping Assistant", text: "Describe what you need and get matching listings." },
];

export function WhyChoose() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_2fr] lg:py-16">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Why choose Bechedaw.com?</h2>
          <p className="mt-3 max-w-sm text-muted-foreground">
            Buying used should not feel like a gamble. Here is what we check for you.
          </p>
        </div>
        <ul className="divide-y divide-primary/15 border-y border-primary/15">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-4 py-5">
              <benefit.icon className="mt-0.5 size-6 shrink-0 text-primary" />
              <div className="sm:grid sm:flex-1 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <h3 className="font-semibold">{benefit.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground sm:mt-0.5">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
