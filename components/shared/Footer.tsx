import Link from "next/link";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { SocialIcons } from "@/components/shared/SocialIcons";
import { navLinks } from "@/lib/nav-links";

const importantLinks = [
  { href: "/become-a-seller", label: "Become a seller" },
  { href: "/dashboard", label: "My account" },
  { href: "/terms", label: "Terms" },
];

const headingStyle = "mb-3 text-sm font-semibold";
const linkStyle = "text-sm text-white/80 transition-colors hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        <div className="space-y-4">
          <p className="text-xl font-bold tracking-tight">Bechedaw</p>
          <p className="max-w-xs text-sm text-white/80">
            Buy and sell pre-owned goods with verified sellers in your community.
          </p>
          <SocialIcons />
        </div>

        <nav aria-label="Footer">
          <h2 className={headingStyle}>Explore</h2>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkStyle}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingStyle}>Useful links</h2>
          <ul className="space-y-2">
            {importantLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkStyle}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 space-y-6">
          <div>
            <h2 className={headingStyle}>Newsletter</h2>
            <NewsletterForm />
          </div>
          <address className="text-sm text-white/80 not-italic">
            Dhaka, Bangladesh
            <br />
            <a href="mailto:support@bechedaw.com" className="hover:text-white hover:underline">
              support@bechedaw.com
            </a>
          </address>
        </div>
      </div>

      <p className="border-t border-white/15 px-4 py-5 text-center text-sm text-white/80">
        &copy; 2026 Bechedaw.com. All rights reserved.
      </p>
    </footer>
  );
}
