import { Label } from "@/components/ui/label";

type Props = { label: string; name?: string; error?: string; children: React.ReactNode };

// Puts a label above a form field and its error message below.
export function FieldWrapper({ label, name, error, children }: Props) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
