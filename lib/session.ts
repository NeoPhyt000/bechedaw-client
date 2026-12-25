import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Role, SessionUser } from "./types";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

// Use these functions only in server components (pages and layouts).

// Returns the logged-in user, or null for a visitor.
export async function getUser(): Promise<SessionUser | null> {
  const cookie = (await headers()).get("cookie");
  if (!cookie) return null;

  const response = await fetch(`${apiUrl}/api/auth/get-session`, {
    headers: { cookie },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not check your login. Please try again.");

  const session = await response.json();
  return session?.user ?? null;
}

// Sends visitors to login, and users with another role to the unauthorized page.
export async function requireRole(role: Role): Promise<SessionUser> {
  const user = await getUser();
  if (!user) redirect(`/login?next=/dashboard/${role}`);
  if (user.role !== role) redirect("/unauthorized");
  return user;
}
