import { ShoppingCartIcon } from "lucide-react";
import { LinkButton } from "@/components/shared/LinkButton";

// The cart icon in the navbar, with the number of products in it.
export function CartLink({ count }: { count: number }) {
  return (
    <LinkButton
      href="/cart"
      variant="ghost"
      size="icon-lg"
      aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "product" : "products"}` : "Cart"}
      className="relative"
    >
      <ShoppingCartIcon className="size-5" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
          {count}
        </span>
      )}
    </LinkButton>
  );
}
