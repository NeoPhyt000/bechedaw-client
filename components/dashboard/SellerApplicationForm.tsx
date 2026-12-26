"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FieldWrapper } from "@/components/shared/FieldWrapper";
import { FormField } from "@/components/shared/FormField";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api/client";
import { applicationSchema, type ApplicationValues } from "@/lib/validations/profile";

const MAX_SIZE = 4 * 1024 * 1024; // 4 MB, the same as on the server

export function SellerApplicationForm() {
  const router = useRouter();
  const [document, setDocument] = useState<File | null>(null);
  const [documentError, setDocumentError] = useState("");
  const { register, handleSubmit, formState } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
  });
  const { errors, isSubmitting } = formState;

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    const isTooBig = file !== null && file.size > MAX_SIZE;
    setDocument(isTooBig ? null : file);
    setDocumentError(isTooBig ? "The photo must be smaller than 4 MB" : "");
  }

  // Runs when the text fields have mistakes, so the missing photo is shown at the same time.
  function checkDocument() {
    if (!document) setDocumentError((oldError) => oldError || "Add a photo of your NID or another document");
    return document;
  }

  async function onSubmit(values: ApplicationValues) {
    const file = checkDocument();
    if (!file) return;

    const formData = new FormData();
    formData.append("businessName", values.businessName);
    formData.append("businessDescription", values.businessDescription);
    formData.append("image", file);

    try {
      await apiFetch("/sellers/applications", { method: "POST", body: formData });
      toast.success("Application sent");
      router.refresh(); // shows the "under review" message
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send your application.");
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit(onSubmit, checkDocument)}
      noValidate
      className="max-w-2xl space-y-5 rounded-xl border bg-card p-5 sm:p-6"
    >
      <FormField label="Business name" error={errors.businessName?.message} {...register("businessName")} />
      <TextareaField
        label="Business description"
        placeholder="What do you sell, and where are you based?"
        error={errors.businessDescription?.message}
        {...register("businessDescription")}
      />
      <FieldWrapper label="Photo of your NID or another document" name="document" error={documentError}>
        <Input
          id="document"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFile}
          aria-invalid={Boolean(documentError)}
          className="h-10 cursor-pointer pt-1.5"
        />
        <p className="text-xs text-muted-foreground">JPG, PNG or WEBP, up to 4 MB. Only our admins can see it.</p>
      </FieldWrapper>
      <Button type="submit" className="h-10 px-5" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send application"}
      </Button>
    </form>
  );
}
