import Link from "next/link";

type Props = { title: string; href: string; children: React.ReactNode };

// A heading with a "View all" link, used on the overview pages.
export function OverviewSection({ title, href, children }: Props) {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Link href={href} className="text-sm font-medium text-primary hover:underline">
          View all
        </Link>
      </div>
      {children}
    </section>
  );
}
