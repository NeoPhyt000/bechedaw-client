"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { SidebarLinks } from "@/components/dashboard/SidebarLinks";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Props = { links: { href: string; label: string }[] };

export function MobileSidebar({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon-lg" aria-label="Open dashboard menu" className="lg:hidden" />}>
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Dashboard</SheetTitle>
        </SheetHeader>
        <div className="px-3">
          <SidebarLinks links={links} onNavigate={() => setIsOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
