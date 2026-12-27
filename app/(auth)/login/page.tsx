import Link from "next/link";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSafePath } from "@/lib/safe-redirect";

// BetterAuth adds ?error=... to this page when Google login does not work.
const googleErrors: Record<string, string> = {
  account_not_linked: "This email already has an account. Log in with your password.",
  banned: "Your account has been banned.",
};

type Props = { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> };

export default async function LoginPage({ searchParams }: Props) {
  const { next, error } = await searchParams;
  const redirectTo = getSafePath(typeof next === "string" ? next : undefined);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Log in</h1>
      {error && <p className="text-sm text-destructive">{googleErrors[String(error)] ?? "Google login failed. Please try again."}</p>}
      <LoginForm redirectTo={redirectTo} />
      <GoogleButton redirectTo={redirectTo} />
      <p className="text-sm text-muted-foreground">
        New here?{" "}
        <Link href="/register" className="font-medium text-primary underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
