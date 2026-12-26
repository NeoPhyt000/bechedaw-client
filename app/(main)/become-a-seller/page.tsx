import type { Metadata } from "next";
import { LinkButton } from "@/components/shared/LinkButton";
import { PageHeader } from "@/components/shared/PageHeader";
import { getSellLink } from "@/lib/dashboard-links";
import { getUser } from "@/lib/session";

export const metadata: Metadata = { title: "Become a Seller | Bechedaw.com" };

const steps = [
  { title: "Send your application", text: "Give your business name, a short description and a photo of your NID or another document." },
  { title: "Wait for approval", text: "An admin reviews it. You can see the status in your dashboard." },
  { title: "List your products", text: "Add photos and a price. Each listing is checked once before buyers see it." },
];

export default async function BecomeSellerInfoPage() {
  const user = await getUser();

  return (
    <main className="flex-1">
      <PageHeader title="Become a seller" text="Already buying on Bechedaw.com? You can sell from the same account." />
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-primary pt-4">
              <h2 className="text-lg font-semibold">
                {index + 1}. {step.title}
              </h2>
              <p className="mt-1.5 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          {user ? (
            user.role !== "admin" && (
              <LinkButton href={getSellLink(user)} variant="accent" className="h-12 px-6 text-base">
                {user.role === "user" ? "Apply now" : "Go to seller dashboard"}
              </LinkButton>
            )
          ) : (
            <>
              <LinkButton
                href="/login?next=/dashboard/user/become-seller"
                variant="accent"
                className="h-12 px-6 text-base"
              >
                Log in to apply
              </LinkButton>
              <LinkButton href="/register" variant="outline" className="h-12 px-6 text-base">
                Create an account
              </LinkButton>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
