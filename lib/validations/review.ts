import { z } from "zod";

// Keep these rules the same as on the server (review.validation.ts).
export const reviewSchema = z.object({
  rating: z.number().min(1, "Choose a rating").max(5),
  comment: z.string().trim().min(10, "Comment must be at least 10 characters").max(500, "Comment is too long"),
});

export type ReviewValues = z.infer<typeof reviewSchema>;
