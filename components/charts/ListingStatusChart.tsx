import { BarList } from "@/components/charts/BarList";
import type { ListingCounts } from "@/lib/types";

// How many listings are active, pending, sold and rejected.
export function ListingStatusChart({ counts }: { counts: ListingCounts }) {
  const items = [
    { name: "Active", total: counts.active },
    { name: "Pending", total: counts.pending },
    { name: "Sold", total: counts.sold },
    { name: "Rejected", total: counts.rejected },
  ];
  return <BarList items={items} emptyText="No listings yet." />;
}
