"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { FormField } from "@/components/shared/FormField";
import { TextareaField } from "@/components/shared/TextareaField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api/client";
import type { Category } from "@/lib/types";
import { categorySchema, type CategoryValues } from "@/lib/validations/category";

type FormProps = { category?: Category; onSaved: () => void };

function CategoryForm({ category, onSaved }: FormProps) {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const { register, handleSubmit, setValue, control, formState } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? "",
      description: category?.description ?? "",
      image: category?.image ?? "",
    },
  });
  const { errors, isSubmitting } = formState;
  const image = useWatch({ control, name: "image" });

  async function onSubmit(values: CategoryValues) {
    try {
      await apiFetch(category ? `/categories/${category._id}` : "/categories", {
        method: category ? "PATCH" : "POST",
        body: JSON.stringify(values),
      });
      toast.success(category ? "Category updated" : "Category created");
      router.refresh();
      onSaved();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the category.");
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField label="Name" error={errors.name?.message} {...register("name")} />
      <TextareaField label="Description" error={errors.description?.message} {...register("description")} />
      <ImageUploader
        maxImages={1}
        images={image ? [image] : []}
        onChange={(images) => setValue("image", images[0] ?? "", { shouldValidate: true })}
        onUploading={setIsUploading}
        error={errors.image?.message}
      />
      <Button type="submit" className="h-10 px-5" disabled={isSubmitting || isUploading}>
        {isSubmitting ? "Saving..." : "Save category"}
      </Button>
    </form>
  );
}

// A button that opens the form. With a category it edits, without one it creates.
export function CategoryDialog({ category }: { category?: Category }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button size="lg" variant={category ? "outline" : "default"} onClick={() => setIsOpen(true)}>
        {category ? "Edit" : "Add category"}
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{category ? "Edit category" : "Add category"}</DialogTitle>
          </DialogHeader>
          <CategoryForm category={category} onSaved={() => setIsOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
