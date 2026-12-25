import { redirect } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { getUser } from "@/lib/session";

type Props = { children: React.ReactNode };

export default async function AuthLayout({ children }: Props) {
  // Logged-in users do not need the login or register page.
  if (await getUser()) redirect("/dashboard");

  return (
    <main className="flex flex-1 items-center justify-center bg-secondary px-4 py-10">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 sm:p-8">
        <div className="mb-6">
          <Logo />
        </div>
        {children}
      </div>
    </main>
  );
}
