import { PlusIcon } from "lucide-react";
import { CartLink } from "@/components/cart/CartLink";
import { LinkButton } from "@/components/shared/LinkButton";
import { Logo } from "@/components/shared/Logo";
import { MobileMenu } from "@/components/shared/MobileMenu";
import { NavLinks } from "@/components/shared/NavLinks";
import { NotificationBell } from "@/components/shared/NotificationBell";
import { SearchBar } from "@/components/shared/SearchBar";
import { UserMenu } from "@/components/shared/UserMenu";
import { getSellLink } from "@/lib/dashboard-links";
import { getUser } from "@/lib/session";

export async function Navbar() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex h-16 items-center gap-2 md:gap-8">
          <div className="md:hidden">
            <MobileMenu isLoggedIn={Boolean(user)} sellLink={user?.role === "admin" ? null : getSellLink(user)} />
          </div>
          <Logo />

          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {!user && (
              <div className="hidden gap-2 md:flex">
                <LinkButton href="/login" variant="ghost">
                  Log in
                </LinkButton>
                <LinkButton href="/register" variant="outline">
                  Register
                </LinkButton>
              </div>
            )}
            {user?.role !== "admin" && (
              // Phones have no room for this next to the cart, so logged-in users find it in the menu.
              <LinkButton href={getSellLink(user)} variant="accent" className={user ? "max-sm:hidden" : ""}>
                <PlusIcon /> Sell
              </LinkButton>
            )}
            {user && user.role !== "admin" && <CartLink count={user.cart?.length ?? 0} />}
            {user && user.role !== "admin" && <NotificationBell userId={user.id} />}
            {user && <UserMenu user={user} />}
          </div>
        </div>

        {/* Phones show the search bar on its own row. */}
        <div className="pb-3 md:hidden">
          <SearchBar />
        </div>
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
