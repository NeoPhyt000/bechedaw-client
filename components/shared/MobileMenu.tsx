"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/nav-links";

// The hamburger menu on phones.
export function MobileMenu({ isLoggedIn }: { isLoggedIn: boolean }) {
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
