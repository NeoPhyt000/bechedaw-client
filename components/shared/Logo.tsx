import Link from "next/link";

// The one logo used everywhere, so it always looks the same.
export function Logo() {
  return (
    <Link href="/" className="text-xl font-bold tracking-tight text-primary">
      Bechedaw
    </Link>
  );
}
