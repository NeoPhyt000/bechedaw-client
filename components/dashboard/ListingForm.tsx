"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { FormField } from "@/components/shared/FormField";
import { SelectField } from "@/components/shared/SelectField";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { conditionLabels } from "@/lib/format";
import type { Category, Listing } from "@/lib/types";
import { listingSchema, type ListingValues } from "@/lib/validations/listing";

type Props = { categories: Category[]; listing?: Listing };

const conditionOptions = Object.entries(conditionLabels).map(([value, label]) => ({ value, label }));

// Creates a new listing. When a listing is passed in, it edits that one instead.
export function ListingForm({ categories, listing }: Props) {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);

  const { register, handleSubmit, setValue, control, formState } = useForm<ListingValues>({
    resolver: zodResolver(listingSchema),
    defaultValues: listing
      ? {
          title: listing.title,
          description: listing.description,
          price: listing.price,
          categoryId: listing.categoryId,
          condition: listing.condition,
          location: listing.location,
          images: listing.images,
        }
      : { images: [] },
  });
  const { errors, isSubmitting } = formState;
  const images = useWatch({ control, name: "images" });

  async function onSubmit(values: ListingValues) {
    try {
      const savedListing: Listing = await apiFetch(listing ? `/listings/${listing._id}` : "/listings", {
        method: listing ? "PATCH" : "POST",
        body: JSON.stringify(values),
      });
      toast.success(savedListing.status === "pending" ? "Listing sent for approval" : "Listing updated");
      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the listing.");
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="max-w-3xl space-y-5 rounded-xl border bg-card p-5 sm:p-6"
    >
      <ImageUploader
        images={images}
        onChange={(newImages) => setValue("images", newImages, { shouldValidate: true })}
        onUploading={setIsUploading}
        error={errors.images?.message}
      />
      <FormField label="Title" placeholder="iPhone 12, 128 GB" error={errors.title?.message} {...register("title")} />
      <TextareaField
        label="Description"
        placeholder="Tell buyers about its condition, age and what is included."
        error={errors.description?.message}
        {...register("description")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Category"
          placeholder="Choose a category"
          options={categories.map((category) => ({ value: category._id, label: category.name }))}
          error={errors.categoryId?.message}
          {...register("categoryId")}
        />
        <SelectField
          label="Condition"
          placeholder="Choose a condition"
          options={conditionOptions}
          error={errors.condition?.message}
          {...register("condition")}
        />
        <FormField
          label="Price (BDT)"
          type="number"
          inputMode="numeric"
          error={errors.price?.message}
          {...register("price", { valueAsNumber: true })}
        />
        <FormField label="Location" placeholder="Mirpur, Dhaka" error={errors.location?.message} {...register("location")} />
      </div>
      <Button type="submit" className="h-10 px-5" disabled={isSubmitting || isUploading}>
        {isSubmitting ? "Saving..." : listing ? "Save changes" : "Create listing"}
      </Button>
    </form>
  );
}
