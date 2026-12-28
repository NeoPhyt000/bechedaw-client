import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { LinkButton } from "@/components/shared/LinkButton";
import type { Listing, SessionUser } from "@/lib/types";

type Props = { listing: Listing; user: SessionUser | null };

const noteStyle = "rounded-lg bg-muted px-4 py-3 text-center text-sm font-medium";

// Shows the Buy Now and Add to Cart buttons, or the reason why this person cannot buy.
// The server checks all of this again when an order is placed.
export function BuyBox({ listing, user }: Props) {
  if (listing.status === "sold") return <p className={noteStyle}>This product is sold</p>;
  if (user && user.id === listing.seller?._id) return <p className={noteStyle}>This is your own listing</p>;
  if (user?.role === "admin") return <p className={noteStyle}>Admin accounts cannot buy products</p>;

  const checkoutPath = `/checkout/${listing._id}`;

  return (
    <>
      <LinkButton href={user ? checkoutPath : `/login?next=${checkoutPath}`} className="h-12 w-full text-base">
        Buy Now
      </LinkButton>
      {user?.cart?.includes(listing._id) ? (
        <LinkButton href="/cart" variant="outline" className="mt-3 h-12 w-full text-base">
          View cart
        </LinkButton>
      ) : (
        <AddToCartButton listingId={listing._id} isLoggedIn={Boolean(user)} />
      )}
    </>
  );
}
