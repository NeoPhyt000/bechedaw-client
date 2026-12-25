import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants } from "@/components/ui/button";

type Props = ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

// A link that looks like a button.
export function LinkButton({ variant, size = "lg", className, ...props }: Props) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
