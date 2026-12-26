import { z } from "zod";
import { registerSchema } from "./auth";

// Keep these rules the same as on the server (user.validation.ts and seller.validation.ts).
export const profileSchema = z.object({
  name: registerSchema.shape.name,
  profileImage: registerSchema.shape.image,
  phone: z
    .string()
    .trim()
    .regex(/^((\+?88)?01[3-9]\d{8})?$/, "Enter a valid Bangladeshi phone number"),
  address: z.string().trim().max(200, "Address is too long"),
  businessName: z.string().trim().max(80, "Business name is too long").optional(),
  businessDescription: z.string().trim().max(1000, "Business description is too long").optional(),
});

export const applicationSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(80, "Business name is too long"),
  businessDescription: z
    .string()
    .trim()
    .min(20, "Business description must be at least 20 characters")
    .max(1000, "Business description is too long"),
});

export type ProfileValues = z.infer<typeof profileSchema>;
export type ApplicationValues = z.infer<typeof applicationSchema>;
