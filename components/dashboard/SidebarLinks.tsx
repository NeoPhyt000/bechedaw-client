"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { links: { href: string; label: string }[]; onNavigate?: () => void };

export function SidebarLinks({ links, onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {links.map((link) => {
        // A details page, like /orders/123, also belongs to its list.
        const isDetailsPage = /\/(orders|purchases|users)$/.test(link.href) && pathname.startsWith(`${link.href}/`);
        const isActive = pathname === link.href || isDetailsPage;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
              isActive ? "bg-primary font-medium text-primary-foreground" : "hover:bg-secondary"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
