"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { images: string[]; title: string };

// One large photo. Clicking a small photo below shows it large.
export function ImageGallery({ images, title }: Props) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-muted">
        <Image
          src={images[selected]}
          alt={`${title}, photo ${selected + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width: 1024px) 680px, 95vw"
          className="object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === selected}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-transparent opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-primary aria-pressed:opacity-100"
            >
              <Image src={image} alt="" fill sizes="130px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
