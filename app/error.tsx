"use client";

import { LinkButton } from "@/components/shared/LinkButton";
import { Button } from "@/components/ui/button";

// Shown when a page crashes, for example when the server cannot be reached.
export default function ErrorPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-muted-foreground">We could not load this page. Please try again in a moment.</p>
      <div className="flex gap-2">
        <Button size="lg" onClick={() => window.location.reload()}>
          Try again
        </Button>
        <LinkButton href="/" variant="outline">
          Back to homepage
        </LinkButton>
      </div>
    </main>
  );
}
