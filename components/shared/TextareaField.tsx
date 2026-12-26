import type { ComponentProps } from "react";
import { FieldWrapper } from "@/components/shared/FieldWrapper";
import { Textarea } from "@/components/ui/textarea";

type Props = ComponentProps<typeof Textarea> & { label: string; error?: string };

// A label, a large text box and its error message.
export function TextareaField({ label, error, name, ...textareaProps }: Props) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <Textarea
        id={name}
        name={name}
        className="min-h-32"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...textareaProps}
      />
    </FieldWrapper>
  );
}
