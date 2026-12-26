"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { useState } from "react";
import { FilterForm } from "@/components/listings/FilterForm";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { ListingFilters } from "@/lib/listing-url";
import type { Category } from "@/lib/types";

type Props = { categories: Category[]; filters: ListingFilters };

// On phones and tablets the filters open in a panel.
export function MobileFilters({ categories, filters }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button variant="outline" className="h-10 px-4 lg:hidden" />}>
        <SlidersHorizontalIcon /> Filters
      </SheetTrigger>
      <SheetContent side="left" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <FilterForm categories={categories} filters={filters} onApply={() => setIsOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
