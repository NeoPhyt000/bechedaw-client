import { SearchIcon } from "lucide-react";
import Form from "next/form";
import { Button } from "@/components/ui/button";

// Submitting opens /listings?search=... so the result page can be shared as a link.
export function SearchBar() {
  return (
    <Form action="/listings" role="search" className="relative w-full">
      <input
        type="search"
        name="search"
        aria-label="Search products"
        placeholder="Search phones, sofas, books..."
        maxLength={100}
        className="h-11 w-full rounded-full border border-input bg-background pr-13 pl-5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 md:text-sm"
      />
      <Button type="submit" size="icon-lg" aria-label="Search" className="absolute top-1 right-1 rounded-full">
        <SearchIcon />
      </Button>
    </Form>
  );
}
