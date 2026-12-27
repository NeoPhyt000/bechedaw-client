"use client";

import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { Order } from "@/lib/types";

// Makes the PDF in the browser and downloads it.
export function ReceiptButton({ order }: { order: Order }) {
  const [isWorking, setIsWorking] = useState(false);

  async function handleClick() {
    setIsWorking(true);
    try {
      // The PDF library is big, so it is loaded only after the click.
      const [{ pdf }, { ReceiptDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/receipt/ReceiptDocument"),
      ]);
      const url = URL.createObjectURL(await pdf(<ReceiptDocument order={order} />).toBlob());

      const link = document.createElement("a");
      link.href = url;
      link.download = `bechedaw-receipt-${order._id}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000); // free the memory after the download started
    } catch {
      toast.error("Could not make the receipt. Please try again.");
    }
    setIsWorking(false);
  }

  return (
    <Button size="lg" variant="outline" disabled={isWorking} onClick={handleClick}>
      <DownloadIcon /> {isWorking ? "Preparing..." : "Download receipt"}
    </Button>
  );
}
