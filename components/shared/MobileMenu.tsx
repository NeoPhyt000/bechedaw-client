"use client";

import { MenuIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/nav-links";

type Props = { isLoggedIn: boolean; sellLink: string | null };

// The hamburger menu on phones.
export function MobileMenu({ isLoggedIn, sellLink }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon-lg" aria-label="Open menu" />}>
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col px-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-base hover:bg-secondary"
>
              {link.label}
            </Link>
          ))}
          {sellLink && (
            <LinkButton href={sellLink} onClick={closeMenu} variant="accent" className="mx-3 mt-3">
              <PlusIcon /> Sell
            </LinkButton>
          )}
        </nav>
        {!isLoggedIn && (
          <div className="grid grid-cols-2 gap-2 border-t p-4">
            <LinkButton href="/login" onClick={closeMenu} variant="outline">
              Log in
            </LinkButton>
            <LinkButton href="/register" onClick={closeMenu}>
              Register
            </LinkButton>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
