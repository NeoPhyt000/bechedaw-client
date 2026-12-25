import Link from "next/link";
import { UserMenu } from "@/components/shared/UserMenu";
import { buttonVariants } from "@/components/ui/button";
import { getUser } from "@/lib/session";

// Search and the other links are added together with their pages.
export async function Navbar() {
  const user = await getUser();

  return (
    <header className="border-b bg-card">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-primary">
          Bechedaw<span className="text-foreground">.com</span>
        </Link>

        {user ? (
          <UserMenu user={user} />
        ) : (
          <div className="flex gap-2">
            <Link href="/login" className={buttonVariants({ variant: "ghost", size: "lg" })}>
              Log in
            </Link>
            <Link href="/register" className={buttonVariants({ size: "lg" })}>
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
