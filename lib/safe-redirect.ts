// Only allows pages inside our own website.
// Without this, a link like /login?next=https://bad-site.com could trick users.
export function getSafePath(path?: string) {
  const isOurPage = path?.startsWith("/dashboard") || path?.startsWith("/checkout");
  return path && isOurPage ? path : "/dashboard";
}
