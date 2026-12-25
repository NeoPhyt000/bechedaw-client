"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleButton() {
  async function handleClick() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      errorCallbackURL: "/login",
    });
    if (error) toast.error("Google login is not available right now.");
  }

  return (
    <Button type="button" variant="outline" className="h-10 w-full" onClick={handleClick}>
      Continue with Google
    </Button>
  );
}
