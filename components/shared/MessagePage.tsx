import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type Props = { title: string; text: string };

// A simple full-page message with a button back to the homepage.
export function MessagePage({ title, text }: Props) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="max-w-md text-muted-foreground">{text}</p>
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Back to homepage
      </Link>
    </main>
  );
}
