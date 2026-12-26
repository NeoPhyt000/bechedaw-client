"use client";

import { useState } from "react";
import { ImageGallery } from "@/components/listings/ImageGallery";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { conditionLabels, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

// Lets the admin read a listing before it is public.
export function ListingPreview({ listing }: { listing: Listing }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" size="lg" onClick={() => setIsOpen(true)}>
        View
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="pr-6 wrap-anywhere">{listing.title}</DialogTitle>
          </DialogHeader>
          <ImageGallery images={listing.images} title={listing.title} />
          <p className="text-xl font-bold text-primary">{formatPrice(listing.price)}</p>
          <p className="text-sm text-muted-foreground">
            {conditionLabels[listing.condition]}, {listing.category?.name ?? "no category"}, {listing.location}
          </p>
          <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-line">{listing.description}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
