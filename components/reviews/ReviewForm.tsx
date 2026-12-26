"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { StarInput } from "@/components/reviews/StarInput";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { reviewSchema, type ReviewValues } from "@/lib/validations/review";

export function ReviewForm({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { register, handleSubmit, setValue, control, formState } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 0, comment: "" },
  });
  const { errors, isSubmitting } = formState;
  const rating = useWatch({ control, name: "rating" });

  async function onSubmit(values: ReviewValues) {
    try {
      await apiFetch("/reviews", { method: "POST", body: JSON.stringify({ orderId, ...values }) });
      toast.success("Thank you for your review");
      router.refresh(); // shows the review in place of this form
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send your review.");
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <StarInput
        value={rating}
        onChange={(newRating) => setValue("rating", newRating, { shouldValidate: true })}
        error={errors.rating?.message}
      />
      <TextareaField
        label="Comment"
        placeholder="Was the product as described? How was the seller?"
        error={errors.comment?.message}
        {...register("comment")}
      />
      <Button type="submit" className="h-10 px-5" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send review"}
      </Button>
    </form>
  );
}
