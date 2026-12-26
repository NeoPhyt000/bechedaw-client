import type { ComponentProps } from "react";
import { FieldWrapper } from "@/components/shared/FieldWrapper";

type Props = ComponentProps<"select"> & {
  label: string;
  error?: string;
  placeholder: string;
  options: { value: string; label: string }[];
};

// A label, a dropdown and its error message.
export function SelectField({ label, error, placeholder, options, name, ...selectProps }: Props) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <select
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="h-10 w-full rounded-lg border border-input bg-card px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm"
        {...selectProps}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
