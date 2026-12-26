"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LinkButton } from "@/components/shared/LinkButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { conditionLabels } from "@/lib/format";
import { getListingUrl, readFilters, type ListingFilters } from "@/lib/listing-url";
import type { Category } from "@/lib/types";

type Props = {
  categories: Category[];
  filters: ListingFilters;
  onApply?: () => void;
};

const headingStyle = "mb-2 text-sm font-semibold";
const optionStyle =
  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-muted has-checked:bg-secondary has-checked:font-medium";

export function FilterForm({ categories, filters, onApply }: Props) {
  const router = useRouter();
  const [priceError, setPriceError] = useState("");

  const categoryOptions = [{ value: "", label: "All categories" }].concat(
    categories.map((category) => ({ value: category._id, label: category.name }))
  );
  const conditionOptions = [{ value: "", label: "Any condition" }].concat(
    Object.entries(conditionLabels).map(([value, label]) => ({ value, label }))
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newFilters = readFilters(Object.fromEntries(formData) as Record<string, string>);

    const { minPrice, maxPrice } = newFilters;
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setPriceError("Minimum price cannot be more than maximum price");
      return;
    }
    setPriceError("");

    // Keep the chosen order. The page number is left out, so results start at page 1 again.
    if (filters.sort) newFilters.sort = filters.sort;
    router.push(getListingUrl(newFilters));
    onApply?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <label className="block">
        <span className={`block ${headingStyle}`}>Keyword</span>
        <Input name="search" defaultValue={filters.search} maxLength={100} placeholder="iPhone, sofa..." className="h-10" />
      </label>

      <fieldset>
        <legend className={headingStyle}>Category</legend>
        {categoryOptions.map((option) => (
          <label key={option.value} className={optionStyle}>
            <input
              type="radio"
              name="category"
              value={option.value}
              defaultChecked={(filters.category ?? "") === option.value}
              className="size-4 accent-primary"
            />
            {option.label}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={headingStyle}>Price (BDT)</legend>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            name="minPrice"
            min={0}
            defaultValue={filters.minPrice}
            placeholder="Min"
            aria-label="Minimum price"
            className="h-10"
          />
          <span className="text-muted-foreground">to</span>
          <Input
            type="number"
            name="maxPrice"
            min={0}
            defaultValue={filters.maxPrice}
            placeholder="Max"
            aria-label="Maximum price"
            className="h-10"
          />
        </div>
        {priceError && (
          <p role="alert" className="mt-1.5 text-sm text-destructive">
            {priceError}
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend className={headingStyle}>Condition</legend>
        {conditionOptions.map((option) => (
          <label key={option.value} className={optionStyle}>
            <input
              type="radio"
              name="condition"
              value={option.value}
              defaultChecked={(filters.condition ?? "") === option.value}
              className="size-4 accent-primary"
            />
            {option.label}
          </label>
        ))}
      </fieldset>

      <label className="block">
        <span className={`block ${headingStyle}`}>Location</span>
        <Input name="location" defaultValue={filters.location} maxLength={60} placeholder="Dhaka" className="h-10" />
      </label>

      <div className="grid grid-cols-2 gap-2">
        <LinkButton href="/listings" variant="outline" onClick={onApply} className="h-10">
          Clear
        </LinkButton>
        <Button type="submit" className="h-10">
          Apply
        </Button>
      </div>
    </form>
  );
}
