import Image from "next/image";
import { formatPrice } from "@/lib/format";

type Item = { id: string; title: string; image: string; amount: number };

// The products and the total price, on the checkout page, the payment result page and the order page.
export function OrderSummary({ items }: { items: Item[] }) {
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="rounded-xl border bg-card p-5 text-left sm:p-6">
      <h2 className="text-lg font-semibold">Order summary</h2>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="font-medium wrap-anywhere">{item.title}</p>
              {/* With one product, the total already shows its price. */}
              {items.length > 1 && <p className="mt-0.5 text-sm text-muted-foreground">{formatPrice(item.amount)}</p>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex justify-between border-t pt-4 font-semibold">
        <span>Total</span>
        <span className="text-primary">{formatPrice(total)}</span>
      </p>
    </section>
  );
}
