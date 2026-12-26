// Gets a short-lived JWT for the logged-in user.
async function getToken() {
  const response = await fetch("/api/auth/token");
  if (!response.ok) throw new Error("Please log in first.");

  const data = await response.json();
  return data.token as string;
}

// Downloads a private file and returns a temporary link to show it.
export async function fetchPrivateFile(path: string) {
  const response = await fetch(`/api/v1${path}`, { headers: { Authorization: `Bearer ${await getToken()}` } });
  if (!response.ok) throw new Error("Could not open the document.");
  return URL.createObjectURL(await response.blob());
}

// Calls a protected API from the browser. Example: await apiFetch("/users/me")
export async function apiFetch(path: string, options: RequestInit = {}) {
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${await getToken()}`);

  // Text bodies are JSON. For files (FormData) the browser sets the type itself.
  if (typeof options.body === "string") headers.set("Content-Type", "application/json");

  const response = await fetch(`/api/v1${path}`, { ...options, headers });
  const result = await response.json();

  if (!response.ok) throw new Error(result.message ?? "Something went wrong.");
  return result.data;
}
