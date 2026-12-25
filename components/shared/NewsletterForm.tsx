"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// The assignment asks for the design only, so the email is not saved anywhere.
export function NewsletterForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    toast.info("Our newsletter is coming soon.");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        aria-label="Email for newsletter"
        placeholder="Your email"
        className="h-9 w-full min-w-0 flex-1 rounded-lg border border-white/30 bg-white/10 px-3 text-base outline-none placeholder:text-white/70 focus-visible:ring-3 focus-visible:ring-white/40 md:text-sm"
      />
      <Button type="submit" variant="accent" size="lg">
        Subscribe
      </Button>
    </form>
  );
}
