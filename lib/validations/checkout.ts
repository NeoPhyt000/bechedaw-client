import { z } from "zod";

// Keep these rules the same as on the server (payment.validation.ts).
export const shippingSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?88)?01[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number"),
  address: z
    .string()
    .trim()
    .min(10, "Write your full address (at least 10 characters)")
    .max(200, "Address is too long"),
});

export type ShippingValues = z.infer<typeof shippingSchema>;
