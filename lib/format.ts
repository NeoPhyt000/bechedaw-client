import type { Condition } from "@/lib/types";

// 125000 becomes "৳1,25,000", the way prices are written in Bangladesh.
export function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-IN")}`;
}

export const conditionLabels: Record<Condition, string> = {
  new: "New",
  "like-new": "Like new",
  used: "Used",
  refurbished: "Refurbished",
};

// Example: "26 Dec 2026"
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}
