import { z } from "zod";

// Keep this rule the same as on the server (order.validation.ts).
export const refundSchema = z.object({
  reason: z.string().trim().min(10, "Reason must be at least 10 characters").max(500, "Reason is too long"),
});

export type RefundValues = z.infer<typeof refundSchema>;
