type Props = { items: { name: string; total: number }[]; emptyText: string };

// Horizontal bars with the number at the end. The longest bar is the highest number.
export function BarList({ items, emptyText }: Props) {
  const highest = Math.max(...items.map((item) => item.total), 0);
  if (highest === 0) return <p className="py-10 text-center text-sm text-muted-foreground">{emptyText}</p>;

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.name} className="text-sm">
          <p className="mb-1.5 wrap-anywhere">{item.name}</p>
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <div className="h-3 rounded-r-sm bg-chart-1" style={{ width: `${(item.total / highest) * 100}%` }} />
            </div>
            <span className="w-8 text-right font-medium tabular-nums">{item.total}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
