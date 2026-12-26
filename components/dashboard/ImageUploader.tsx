"use client";

import { ImagePlusIcon, Loader2Icon, XIcon } from "lucide-react";
import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api/client";

const MAX_SIZE = 4 * 1024 * 1024; // 4 MB, the same as on the server

type Props = {
  images: string[];
  maxImages?: number;
  onChange: (images: string[]) => void;
  onUploading: (isUploading: boolean) => void;
  error?: string;
};

export function ImageUploader({ images, maxImages = 5, onChange, onUploading, error }: Props) {
  const [isUploading, setIsUploading] = useState(false);

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = ""; // lets the same file be chosen again
    if (images.length + files.length > maxImages) {
      toast.error(maxImages === 1 ? "Choose only one image" : `You can add up to ${maxImages} images`);
      return;
    }

    setIsUploading(true);
    onUploading(true);
    const newImages = [...images];

    // The server takes one image per request, so upload them one after another.
    for (const file of files) {
      try {
        if (file.size > MAX_SIZE) throw new Error("The image must be smaller than 4 MB.");
        const formData = new FormData();
        formData.append("image", file);
        const { url } = await apiFetch("/uploads/image", { method: "POST", body: formData });
        newImages.push(url);
      } catch (uploadError) {
        const message = uploadError instanceof Error ? uploadError.message : "Upload failed.";
        toast.error(`${file.name}: ${message}`);
      }
    }

    onChange(newImages);
    setIsUploading(false);
    onUploading(false);
  }

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{maxImages === 1 ? "Image" : "Images"}</legend>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {images.map((image, index) => (
          <div key={image} className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
            <Image src={image} alt={`Photo ${index + 1}`} fill sizes="150px" className="object-cover" />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => onChange(images.filter((item) => item !== image))}
              aria-label={`Remove photo ${index + 1}`}
              className="absolute top-1 right-1 grid size-7 cursor-pointer place-items-center rounded-full bg-card shadow-sm hover:text-destructive focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        ))}

        {images.length < maxImages && (
          <label className="grid aspect-square cursor-pointer place-items-center rounded-lg border-2 border-dashed text-muted-foreground transition-colors hover:border-primary hover:text-primary has-disabled:cursor-wait has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple={maxImages > 1}
              disabled={isUploading}
              onChange={handleFiles}
              className="sr-only"
            />
            <span className="flex flex-col items-center gap-1 text-xs">
              {isUploading ? <Loader2Icon className="size-6 animate-spin" /> : <ImagePlusIcon className="size-6" />}
              {isUploading ? "Uploading..." : maxImages === 1 ? "Add photo" : "Add photos"}
            </span>
          </label>
        )}
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground">
        {maxImages === 1
          ? "JPG, PNG or WEBP, up to 4 MB."
          : `Up to ${maxImages} photos, JPG, PNG or WEBP, 4 MB each. The first one is shown on the card.`}
      </p>
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </fieldset>
  );
}
