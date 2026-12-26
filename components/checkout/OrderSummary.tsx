import Image from "next/image";
import { formatPrice } from "@/lib/format";

type Props = { title: string; image: string; amount: number };

// The product and the total price, on the checkout page and the payment result page.
export function OrderSummary({ title, image, amount }: Props) {
  return (
    <section className="rounded-xl border bg-card p-5 text-left sm:p-6">
      <h2 className="text-lg font-semibold">Order summary</h2>
      <div className="mt-4 flex items-center gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Image src={image} alt="" fill sizes="80px" className="object-cover" />
        </div>
        <p className="min-w-0 font-medium wrap-anywhere">{title}</p>
      </div>
      <p className="mt-5 flex justify-between border-t pt-4 font-semibold">
        <span>Total</span>
        <span className="text-primary">{formatPrice(amount)}</span>
      </p>
    </section>
  );
}
