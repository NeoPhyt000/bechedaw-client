import { headers } from "next/headers";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

// Calls a protected API from a server component (pages and layouts).
// In the browser, use apiFetch from lib/api/client.ts instead.
// With allowNotFound, a missing item gives null, so the page can show its 404 message.
export async function serverFetch(path: string, options: { allowNotFound?: boolean } = {}) {
  const cookie = (await headers()).get("cookie") ?? "";

  // First change the login cookie into a JWT, then send that JWT to our API.
  const tokenResponse = await fetch(`${apiUrl}/api/auth/token`, { headers: { cookie }, cache: "no-store" });
  if (!tokenResponse.ok) throw new Error("Please log in first.");
  const { token } = await tokenResponse.json();

  const response = await fetch(`${apiUrl}/api/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (response.status === 404 && options.allowNotFound) return null;
  const result = await response.json();

  if (!response.ok) throw new Error(result.message ?? "Something went wrong.");
  return result.data;
}
