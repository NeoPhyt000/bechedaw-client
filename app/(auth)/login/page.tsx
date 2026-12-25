import Link from "next/link";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSafePath } from "@/lib/safe-redirect";

type Props = { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> };

export default async function LoginPage({ searchParams }: Props) {
  const { next, error } = await searchParams;
  const redirectTo = getSafePath(typeof next === "string" ? next : undefined);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Log in</h1>
      {error && <p className="text-sm text-destructive">Google login failed. Please try again.</p>}
      <LoginForm redirectTo={redirectTo} />
      <GoogleButton />
      <p className="text-sm text-muted-foreground">
        New here?{" "}
        <Link href="/register" className="font-medium text-primary underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
