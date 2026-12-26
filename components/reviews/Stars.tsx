import { StarIcon } from "lucide-react";

const numbers = [1, 2, 3, 4, 5];

// Shows a rating as five stars, for example 4 full stars and 1 empty star.
export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {numbers.map((number) => (
        <StarIcon
          key={number}
          className={`size-4 ${number <= Math.round(rating) ? "fill-accent text-accent" : "text-input"}`}
        />
      ))}
    </span>
  );
}
