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

// Example: "26 Dec 2026, 14:30"
export function formatDateTime(date: string) {
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  });
}

// "2026-12" becomes "December 2026", or "Dec" when short.
export function formatMonth(month: string, style: "long" | "short" = "long") {
  const options: Intl.DateTimeFormatOptions =
    style === "short" ? { month: "short" } : { month: "long", year: "numeric" };
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}
