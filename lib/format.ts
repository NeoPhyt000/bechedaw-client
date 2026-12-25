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
