import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

// Keep these rules the same as user.validation.ts on the server.
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password needs at least one uppercase letter")
    .regex(/[a-z]/, "Password needs at least one lowercase letter"),
  image: z.url({ protocol: /^https?$/, message: "Enter a valid image link" }),
  accountType: z.enum(["buy", "sell"], "Choose Buy or Sell"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
