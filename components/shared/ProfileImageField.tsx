"use client";

import { UserIcon } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { uploadProfileImage } from "@/lib/api/client";

const MAX_SIZE = 4 * 1024 * 1024; // 4 MB, the same as on the server

type Props = {
  image: string;
  onChange: (image: string) => void;
  onUploading: (isUploading: boolean) => void;
  error?: string;
};

export function ProfileImageField({ image, onChange, onUploading, error }: Props) {
  const [isUploading, setIsUploading] = useState(false);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // lets the same file be chosen again
    if (!file) return;
    if (file.size > MAX_SIZE) {
      toast.error("The image must be smaller than 4 MB.");
      return;
    }

    setIsUploading(true);
    onUploading(true);
    try {
      onChange(await uploadProfileImage(file));
    } catch (uploadError) {
      toast.error(uploadError instanceof Error ? uploadError.message : "Could not upload the photo.");
    }
    setIsUploading(false);
    onUploading(false);
  }

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">Profile photo</p>
      <div className="flex items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border bg-muted text-muted-foreground">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element -- Google photos come from other websites
            <img src={image} alt="Your profile photo" className="size-full object-cover" />
          ) : (
            <UserIcon className="size-7" />
          )}
        </span>
        <label className="cursor-pointer rounded-lg border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted has-disabled:cursor-wait has-disabled:opacity-60 has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={isUploading}
            onChange={handleFile}
            className="sr-only"
          />
          {isUploading ? "Uploading..." : image ? "Change photo" : "Choose photo"}
        </label>
      </div>
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}
