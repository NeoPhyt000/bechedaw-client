import { z } from "zod";

// Keep these rules the same as on the server (category.validation.ts).
export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(40, "Name is too long"),
  description: z
    .string()
    .trim()
    .min(5, "Description must be at least 5 characters")
    .max(200, "Description is too long"),
  image: z.string().min(1, "Add an image"),
});

export type CategoryValues = z.infer<typeof categorySchema>;
