import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

type Props = { children: React.ReactNode };

export default async function AuthLayout({ children }: Props) {
  // Logged-in users do not need the login or register page.
  if (await getUser()) redirect("/dashboard");

  return (
    <main className="flex flex-1 items-center justify-center bg-secondary px-4 py-10">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 sm:p-8">
        <Link href="/" className="mb-6 block text-xl font-bold tracking-tight text-primary">
          Bechedaw<span className="text-foreground">.com</span>
        </Link>
        {children}
      </div>
    </main>
  );
}
