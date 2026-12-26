"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api/client";
import { refundSchema, type RefundValues } from "@/lib/validations/refund";

// The buyer writes why they want their money back. An admin decides.
export function RefundDialog({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { register, handleSubmit, formState } = useForm<RefundValues>({ resolver: zodResolver(refundSchema) });
  const { errors, isSubmitting } = formState;

  async function onSubmit(values: RefundValues) {
    try {
      await apiFetch(`/orders/mine/${orderId}/refund-request`, { method: "PATCH", body: JSON.stringify(values) });
      toast.success("Refund request sent");
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send your request.");
    }
  }

  return (
    <>
      <Button variant="outline" size="lg" onClick={() => setIsOpen(true)}>
        Request a refund
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Request a refund</DialogTitle>
            <DialogDescription>You can ask once per order. An admin will read your reason.</DialogDescription>
          </DialogHeader>
          <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <TextareaField
              label="Reason"
              placeholder="What went wrong with this order?"
              error={errors.reason?.message}
              {...register("reason")}
            />
            <Button type="submit" className="h-10 px-5" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send request"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
