import type { Role, SessionUser } from "@/lib/types";

type DashboardLink = { href: string; label: string };

// The sidebar links for each kind of user. New pages are added here when they are built.
export function getDashboardLinks(user: SessionUser): DashboardLink[] {
  const overview = { href: `/dashboard/${user.role}`, label: "Overview" };
  const profile = { href: `/dashboard/${user.role}/profile`, label: "Profile" };

  if (user.role === "seller") {
    const purchases = { href: "/dashboard/seller/purchases", label: "My Purchases" };
    const wishlist = { href: "/dashboard/seller/wishlist", label: "Wishlist" };

    // A seller who is not approved yet can buy, but cannot sell.
    if (user.sellerStatus !== "approved") return [overview, purchases, wishlist];

    return [
      overview,
      { href: "/dashboard/seller/listings", label: "My Listings" },
      { href: "/dashboard/seller/listings/create", label: "Create Listing" },
      { href: "/dashboard/seller/sales", label: "My Sales" },
      purchases,
      wishlist,
      profile,
    ];
  }

  if (user.role === "admin") {
    return [
      overview,
      { href: "/dashboard/admin/users", label: "Users" },
      { href: "/dashboard/admin/sellers", label: "Sellers" },
      { href: "/dashboard/admin/listings", label: "Listings" },
      { href: "/dashboard/admin/categories", label: "Categories" },
      { href: "/dashboard/admin/orders", label: "Orders" },
      { href: "/dashboard/admin/transactions", label: "Transactions" },
      { href: "/dashboard/admin/reviews", label: "Reviews" },
      profile,
    ];
  }

  return [
    overview,
    { href: "/dashboard/user/orders", label: "My Orders" },
    { href: "/dashboard/user/wishlist", label: "Wishlist" },
    { href: "/dashboard/user/reviews", label: "My Reviews" },
    { href: "/dashboard/user/become-seller", label: "Become a Seller" },
    profile,
  ];
}

// The page with the orders this person bought.
export function getOrdersPath(role: Role) {
  return role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders";
}

// Where the "Sell" buttons on the website lead.
export function getSellLink(user: SessionUser | null) {
  if (!user) return "/register";
  if (user.role === "user") return "/dashboard/user/become-seller";
  if (user.role === "seller" && user.sellerStatus === "approved") return "/dashboard/seller/listings/create";
  return "/dashboard";
}
