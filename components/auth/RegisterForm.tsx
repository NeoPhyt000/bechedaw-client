"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { ProfileImageField } from "@/components/shared/ProfileImageField";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";

const accountTypes = [
  { value: "buy", title: "I want to Buy", text: "Start shopping right away" },
  { value: "sell", title: "I want to Sell", text: "Needs admin approval" },
];

export function RegisterForm() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const { register, handleSubmit, setValue, control, formState } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { accountType: "buy", image: "" },
  });
  const { errors, isSubmitting } = formState;
  const image = useWatch({ control, name: "image" });

  async function onSubmit(values: RegisterValues) {
    const { error } = await authClient.signUp.email(values);
    if (error) {
      toast.error(error.message ?? "Could not create your account. Please try again.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <fieldset className="grid grid-cols-2 gap-3">
        <legend className="mb-1.5 text-sm font-medium">Account type</legend>
        {accountTypes.map((type) => (
          <label
            key={type.value}
            className="cursor-pointer rounded-lg border p-3 has-checked:border-primary has-checked:bg-secondary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <input type="radio" value={type.value} className="sr-only" {...register("accountType")} />
            <span className="block text-sm font-medium">{type.title}</span>
            <span className="block text-xs text-muted-foreground">{type.text}</span>
          </label>
        ))}
      </fieldset>

      <FormField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <FormField
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <ProfileImageField
        image={image}
        onChange={(newImage) => setValue("image", newImage, { shouldValidate: true })}
        onUploading={setIsUploading}
        error={errors.image?.message}
      />
      <Button type="submit" className="h-10 w-full" disabled={isSubmitting || isUploading}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
