export type PageParams = Promise<Record<string, string | string[] | undefined>>;

// Reads the named options from a page URL, and drops empty or repeated ones.
export async function readParams<Name extends string>(searchParams: PageParams, names: Name[]) {
  const params = await searchParams;
  const result: Partial<Record<Name, string>> = {};

  for (const name of names) {
    const value = params[name];
    if (typeof value === "string" && value.trim()) result[name] = value.trim();
  }
  return result;
}
