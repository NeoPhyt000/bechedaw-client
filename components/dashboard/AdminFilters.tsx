import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Option = { value: string; label: string };
type Props = {
  action: string; // the page that shows the results
  placeholder: string;
  search?: string;
  selects: { name: string; label: string; value?: string; options: Option[] }[];
  dates?: { name: string; label: string; value?: string }[];
};

// Search box, dropdowns and dates above an admin table. The values go into the page URL.
export function AdminFilters({ action, placeholder, search, selects, dates = [] }: Props) {
  return (
    <Form action={action} className="mb-5 flex flex-wrap gap-3">
      <Input
        type="search"
        name="search"
        defaultValue={search}
        maxLength={100}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-10 w-full bg-card sm:w-72"
      />
      {selects.map((select) => (
        <select
          key={select.name}
          name={select.name}
          defaultValue={select.value}
          aria-label={select.label}
          className="h-10 rounded-lg border border-input bg-card px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
        >
          {select.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ))}
      {dates.map((date) => (
        <label key={date.name} className="flex items-center gap-2 text-sm text-muted-foreground">
          {date.label}
          <Input type="date" name={date.name} defaultValue={date.value} className="h-10 w-40 bg-card text-foreground" />
        </label>
      ))}
      <Button type="submit" className="h-10 px-4">
        Apply
      </Button>
    </Form>
  );
}
