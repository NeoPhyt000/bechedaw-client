import type { SessionUser } from "@/lib/types";

type DashboardLink = { href: string; label: string };

// The sidebar links for each kind of user. New pages are added here when they are built.
export function getDashboardLinks(user: SessionUser): DashboardLink[] {
  const overview = { href: `/dashboard/${user.role}`, label: "Overview" };

  if (user.role === "seller" && user.sellerStatus === "approved") {
    return [
      overview,
      { href: "/dashboard/seller/listings", label: "My Listings" },
      { href: "/dashboard/seller/listings/create", label: "Create Listing" },
    ];
  }

  if (user.role === "admin") {
    return [
      overview,
      { href: "/dashboard/admin/sellers", label: "Sellers" },
      { href: "/dashboard/admin/listings", label: "Listings" },
    ];
  }

  return [overview];
}

// Where the "Sell" buttons on the website lead.
export function getSellLink(user: SessionUser | null) {
  if (!user) return "/register";
  if (user.role === "seller" && user.sellerStatus === "approved") return "/dashboard/seller/listings/create";
  return "/dashboard";
}
