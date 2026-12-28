const allowedPages = ["/dashboard", "/cart", "/checkout", "/payment", "/listings"];

// Only allows pages inside our own website.
// Without this, a link like /login?next=https://bad-site.com could trick users.
export function getSafePath(path?: string) {
  const isOurPage = allowedPages.some((page) => path?.startsWith(page));
  return path && isOurPage ? path : "/dashboard";
}
