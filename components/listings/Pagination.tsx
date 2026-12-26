import { LinkButton } from "@/components/shared/LinkButton";
import { getListingUrl, type ListingFilters } from "@/lib/listing-url";

type Props = { filters: ListingFilters; page: number; totalPages: number };

export function Pagination({ filters, page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  const getPageUrl = (number: number) => getListingUrl({ ...filters, page: String(number) });

  // Show at most 5 page numbers, with the current page near the middle.
  const firstNumber = Math.max(1, Math.min(page - 2, totalPages - 4));
  const lastNumber = Math.min(totalPages, firstNumber + 4);
  const numbers = [];
  for (let number = firstNumber; number <= lastNumber; number++) numbers.push(number);

  return (
    <nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-2">
      {page > 1 && (
        <LinkButton href={getPageUrl(page - 1)} variant="outline" className="h-10 px-4">
          Previous
        </LinkButton>
      )}
      {numbers.map((number) => (
        <LinkButton
          key={number}
          href={getPageUrl(number)}
          variant={number === page ? "default" : "outline"}
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          className="size-10"
        >
          {number}
        </LinkButton>
      ))}
      {page < totalPages && (
        <LinkButton href={getPageUrl(page + 1)} variant="outline" className="h-10 px-4">
          Next
        </LinkButton>
      )}
    </nav>
  );
}
