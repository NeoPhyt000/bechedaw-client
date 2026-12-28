"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/shared/FormField";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { shippingSchema, type ShippingValues } from "@/lib/validations/checkout";

type Props = { listingIds: string[]; defaultValues: ShippingValues };

// Saves the delivery details, then sends the buyer to the Stripe payment page.
export function CheckoutForm({ listingIds, defaultValues }: Props) {
  const [isLeaving, setIsLeaving] = useState(false);
  const { register, handleSubmit, formState } = useForm<ShippingValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues,
  });
  const { errors, isSubmitting } = formState;

  // Makes the button work again when the buyer presses the back button on the Stripe page.
  useEffect(() => {
    const handlePageShow = () => setIsLeaving(false);
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  async function onSubmit(shippingAddress: ShippingValues) {
    try {
      // We send no price. The server reads it from the database.
      const { url } = await apiFetch("/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ listingIds, shippingAddress }),
      });
      setIsLeaving(true);
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start the payment.");
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold">Delivery details</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <FormField
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="01712345678"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <TextareaField
        label="Address"
        autoComplete="street-address"
        placeholder="House, road, area and city"
        error={errors.address?.message}
        {...register("address")}
      />
      <Button type="submit" className="h-12 w-full text-base" disabled={isSubmitting || isLeaving}>
        {isSubmitting || isLeaving ? "Opening the payment page..." : "Continue to payment"}
      </Button>
    </form>
  );
}
