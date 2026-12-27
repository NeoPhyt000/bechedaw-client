"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";

type Props = { children: React.ReactNode };

// The providers that need the browser. The root layout itself stays a server component.
export function Providers({ children }: Props) {
  // useState keeps one query client for the whole visit.
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>{children}</TooltipProvider>
    </QueryClientProvider>
  );
}
