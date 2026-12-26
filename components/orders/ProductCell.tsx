import Image from "next/image";
import type { Order } from "@/lib/types";

// The product photo and title, with the order ID below, used in order tables.
export function ProductCell({ order }: { order: Order }) {
  return (
    <div className="flex w-56 items-center gap-3">
      {order.listing && (
        <Image
          src={order.listing.images[0]}
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-lg object-cover"
        />
      )}
      <div className="min-w-0">
        <p className="truncate font-medium">{order.listing?.title ?? "Product"}</p>
        <p className="truncate text-xs text-muted-foreground">{order._id}</p>
      </div>
    </div>
  );
}
