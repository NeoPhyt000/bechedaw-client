type Props = { label: string; value: string | number; note?: string };

// One important number, used at the top of dashboard pages.
export function StatCard({ label, value, note }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}
