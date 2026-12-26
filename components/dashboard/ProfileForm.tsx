"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/shared/FormField";
import { ProfileImageField } from "@/components/shared/ProfileImageField";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import type { Profile } from "@/lib/types";
import { profileSchema, type ProfileValues } from "@/lib/validations/profile";

export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const isSeller = profile.role === "seller";

  const { register, handleSubmit, setValue, control, formState } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profile.name,
      profileImage: profile.profileImage ?? "",
      phone: profile.phone ?? "",
      address: profile.address ?? "",
      businessName: isSeller ? (profile.businessName ?? "") : undefined,
      businessDescription: isSeller ? (profile.businessDescription ?? "") : undefined,
    },
  });
  const { errors, isSubmitting } = formState;
  const profileImage = useWatch({ control, name: "profileImage" });

  async function onSubmit(values: ProfileValues) {
    try {
      await apiFetch("/users/me", { method: "PATCH", body: JSON.stringify(values) });
      toast.success("Profile updated");
      router.refresh(); // shows the new name and photo in the header
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update your profile.");
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="max-w-2xl space-y-5 rounded-xl border bg-card p-5 sm:p-6"
    >
      <ProfileImageField
        image={profileImage}
        onChange={(newImage) => setValue("profileImage", newImage, { shouldValidate: true })}
        onUploading={setIsUploading}
        error={errors.profileImage?.message}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <FormField label="Email (cannot be changed)" name="email" defaultValue={profile.email} disabled />
        <FormField
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="01712345678"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <FormField
          label="Address"
          autoComplete="street-address"
          error={errors.address?.message}
          {...register("address")}
        />
      </div>

      {isSeller && (
        <div className="space-y-5 border-t pt-5">
          <h2 className="font-semibold">Business information</h2>
          <FormField label="Business name" error={errors.businessName?.message} {...register("businessName")} />
          <TextareaField
            label="Business description"
            error={errors.businessDescription?.message}
            {...register("businessDescription")}
          />
        </div>
      )}

      <Button type="submit" className="h-10 px-5" disabled={isSubmitting || isUploading}>
        {isSubmitting ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
