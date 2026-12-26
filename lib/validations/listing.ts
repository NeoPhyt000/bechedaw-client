import { z } from "zod";

// Keep these rules the same as listing.validation.ts on the server.
export const listingSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(100, "Title is too long"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(3000, "Description is too long"),
  price: z
    .number("Enter a price")
    .int("Price must be a whole number")
    .min(100, "Price must be at least 100 BDT")
    .max(999_999, "Price cannot be more than 999,999 BDT"),
  categoryId: z.string().min(1, "Choose a category"),
  condition: z.enum(["new", "like-new", "used", "refurbished"], "Choose a condition"),
  location: z.string().trim().min(2, "Enter a location").max(60, "Location is too long"),
  images: z.array(z.string()).min(1, "Add at least one image").max(5, "You can add up to 5 images"),
});

export type ListingValues = z.infer<typeof listingSchema>;
