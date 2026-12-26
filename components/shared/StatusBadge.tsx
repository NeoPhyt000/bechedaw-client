const styles = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-900" },
  approved: { label: "Approved", color: "bg-emerald-100 text-emerald-900" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-900" },
  sold: { label: "Sold", color: "bg-slate-200 text-slate-800" },
  confirmed: { label: "Confirmed", color: "bg-sky-100 text-sky-900" },
  shipped: { label: "Shipped", color: "bg-violet-100 text-violet-900" },
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-900" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-900" },
  refunded: { label: "Refunded", color: "bg-slate-200 text-slate-800" },
  unpaid: { label: "Unpaid", color: "bg-amber-100 text-amber-900" },
  paid: { label: "Paid", color: "bg-emerald-100 text-emerald-900" },
  failed: { label: "Failed", color: "bg-red-100 text-red-900" },
};

type Props = { status: keyof typeof styles; label?: string };

// The same status always has the same color. Pass a label to show other words.
export function StatusBadge({ status, label }: Props) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status].color}`}>
      {label ?? styles[status].label}
    </span>
  );
}

// An approved listing is called "Active" everywhere on the website.
export function ListingStatusBadge({ status }: Pick<Props, "status">) {
  return <StatusBadge status={status} label={status === "approved" ? "Active" : undefined} />;
}

export function AccountStatusBadge({ isBanned }: { isBanned: boolean }) {
  return isBanned ? <StatusBadge status="rejected" label="Banned" /> : <StatusBadge status="approved" label="Active" />;
}
