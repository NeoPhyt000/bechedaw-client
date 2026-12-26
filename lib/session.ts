import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Role, SessionUser } from "./types";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

// Use these functions only in server components (pages and layouts).

// Returns the logged-in user, or null for a visitor.
// cache() means one page load asks the server only once, even if many components need the user.
export const getUser = cache(async (): Promise<SessionUser | null> => {
  const cookie = (await headers()).get("cookie");
  if (!cookie) return null;

  const response = await fetch(`${apiUrl}/api/auth/get-session`, {
    headers: { cookie },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not check your login. Please try again.");

  const session = await response.json();
  return session?.user ?? null;
});

// Sends visitors to login, and users with another role to the unauthorized page.
export async function requireRole(role: Role): Promise<SessionUser> {
  const user = await getUser();
  if (!user) redirect(`/login?next=/dashboard/${role}`);
  if (user.role !== role) redirect("/unauthorized");
  return user;
}

// For seller pages that need admin approval. Other sellers see their status on the seller dashboard.
export async function requireApprovedSeller(): Promise<SessionUser> {
  const user = await requireRole("seller");
  if (user.sellerStatus !== "approved") redirect("/dashboard/seller");
  return user;
}

// Buyers and sellers can both buy. "path" is the page to come back to after login.
export async function requireBuyer(path: string): Promise<SessionUser> {
  const user = await getUser();
  if (!user) redirect(`/login?next=${path}`);
  if (user.role === "admin") redirect("/unauthorized");
  return user;
}
