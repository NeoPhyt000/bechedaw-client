import { CreditCardIcon, PackageCheckIcon, SearchIcon, UserPlusIcon } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

const steps = [
  { icon: UserPlusIcon, title: "Create your account", text: "Join as a buyer or a seller." },
  { icon: SearchIcon, title: "List or browse", text: "Post your product, or search for one you need." },
  { icon: CreditCardIcon, title: "Pay securely", text: "Complete the payment online through Stripe." },
  { icon: PackageCheckIcon, title: "Receive and review", text: "Get your product and rate the seller." },
];

export function HowItWorks() {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title}>
          <Reveal delay={index * 0.08}>
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="size-5" />
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>
            <h3 className="mt-4 font-semibold">
              {index + 1}. {step.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
