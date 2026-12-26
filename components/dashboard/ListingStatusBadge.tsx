import type { ListingStatus } from "@/lib/types";

const styles: Record<ListingStatus, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-900" },
  approved: { label: "Active", color: "bg-emerald-100 text-emerald-900" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-900" },
  sold: { label: "Sold", color: "bg-slate-200 text-slate-800" },
};

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status].color}`}>
      {styles[status].label}
    </span>
  );
}
