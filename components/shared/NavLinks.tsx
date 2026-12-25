"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/nav-links";

// The row of links on tablet and desktop.
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex gap-6 text-sm">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`block border-b-2 py-2.5 transition-colors hover:text-primary ${
                isActive ? "border-primary font-medium text-primary" : "border-transparent text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
