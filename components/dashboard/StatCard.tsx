type Props = { label: string; value: string | number };

// One important number, used at the top of dashboard pages.
export function StatCard({ label, value }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
    </div>
  );
}
