import Link from "next/link";

type Props = {
  title: string;
  link?: { href: string; label: string };
  children: React.ReactNode;
};

// Gives every homepage section the same width, spacing and heading.
export function Section({ title, link, children }: Props) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 lg:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {link && (
          <Link href={link.href} className="shrink-0 text-sm font-medium text-primary hover:underline">
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
