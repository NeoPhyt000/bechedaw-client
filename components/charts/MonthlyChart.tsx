"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatMonth } from "@/lib/format";

type Series = { key: string; label: string };
type Props = { data: Record<string, string | number>[]; series: Series[] };

const colors = ["var(--chart-1)", "var(--chart-2)"];
const compactNumber = new Intl.NumberFormat("en", { notation: "compact" });

// Columns for the last 6 months. Every row of "data" has a month and one number per series.
export function MonthlyChart({ data, series }: Props) {
  const isEmpty = data.every((row) => series.every((item) => row[item.key] === 0));
  if (isEmpty) return <p className="py-16 text-center text-sm text-muted-foreground">No data in the last 6 months.</p>;

  const config = Object.fromEntries(
    series.map((item, index) => [item.key, { label: item.label, color: colors[index] }])
  );

  return (
    <>
      <ChartContainer config={config} className="aspect-auto h-60 w-full">
        <BarChart data={data} accessibilityLayer barGap={2}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickFormatter={(month) => formatMonth(month, "short")} tickLine={false} axisLine={false} />
          <YAxis
            allowDecimals={false}
            tickFormatter={(value) => compactNumber.format(value)}
            tickLine={false}
            axisLine={false}
            width={40}
          />
          <ChartTooltip content={<ChartTooltipContent labelFormatter={(_, items) => formatMonth(items[0].payload.month)} />} />
          {series.length > 1 && <ChartLegend content={<ChartLegendContent />} />}
          {series.map((item) => (
            <Bar key={item.key} dataKey={item.key} fill={`var(--color-${item.key})`} radius={[4, 4, 0, 0]} maxBarSize={24} />
          ))}
        </BarChart>
      </ChartContainer>

      {/* The same numbers as text, for people who cannot read the chart. */}
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Show as table</summary>
        <table className="mt-2 w-full tabular-nums">
          <thead>
            <tr className="border-b text-left">
              <th className="py-1.5 font-medium">Month</th>
              {series.map((item) => (
                <th key={item.key} className="py-1.5 text-right font-medium">
                  {item.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.month} className="border-b last:border-0">
                <td className="py-1.5">{formatMonth(String(row.month))}</td>
                {series.map((item) => (
                  <td key={item.key} className="py-1.5 text-right">
                    {row[item.key].toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
