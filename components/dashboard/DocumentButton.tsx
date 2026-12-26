"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { fetchPrivateFile } from "@/lib/api/client";

// Shows a seller's NID photo. The file is private, so it is loaded only after a click.
export function DocumentButton({ applicationId }: { applicationId: string }) {
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleOpen() {
    setIsLoading(true);
    try {
      setImageUrl(await fetchPrivateFile(`/sellers/applications/${applicationId}/document`));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not open the document.");
    }
    setIsLoading(false);
  }

  function handleClose() {
    URL.revokeObjectURL(imageUrl); // removes the private photo from the browser's memory
    setImageUrl("");
  }

  return (
    <>
      <Button variant="outline" size="lg" disabled={isLoading} onClick={handleOpen}>
        {isLoading ? "Opening..." : "View document"}
      </Button>
      <Dialog open={Boolean(imageUrl)} onOpenChange={(isOpen) => !isOpen && handleClose()}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>NID or document</DialogTitle>
          </DialogHeader>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image cannot load a private temporary link */}
          {imageUrl && <img src={imageUrl} alt="Seller's document" className="max-h-[70vh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </>
  );
}
