import type { ComponentProps } from "react";
import { FieldWrapper } from "@/components/shared/FieldWrapper";
import { Input } from "@/components/ui/input";

type Props = ComponentProps<typeof Input> & { label: string; error?: string };

// A label, an input and its error message.
export function FormField({ label, error, name, ...inputProps }: Props) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <Input
        id={name}
        name={name}
        className="h-10"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      />
    </FieldWrapper>
  );
}
