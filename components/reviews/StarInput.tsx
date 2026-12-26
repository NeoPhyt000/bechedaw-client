"use client";

import { StarIcon } from "lucide-react";

const labels = ["Very bad", "Bad", "Okay", "Good", "Excellent"];

type Props = { value: number; onChange: (rating: number) => void; error?: string };

// Five radio buttons that look like stars, so the keyboard works too.
export function StarInput({ value, onChange, error }: Props) {
  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-1.5 text-sm font-medium">Rating</legend>
      <div className="flex items-center gap-1">
        {labels.map((label, index) => {
          const rating = index + 1;
          return (
            <label
              key={label}
              className="cursor-pointer rounded-md p-0.5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={value === rating}
                onChange={() => onChange(rating)}
                aria-label={`${rating} stars, ${label}`}
                className="sr-only"
              />
              <StarIcon className={`size-7 ${rating <= value ? "fill-accent text-accent" : "text-muted-foreground"}`} />
            </label>
          );
        })}
        {value > 0 && <span className="ml-2 text-sm text-muted-foreground">{labels[value - 1]}</span>}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </fieldset>
  );
}
