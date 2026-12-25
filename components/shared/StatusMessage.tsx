type Props = { title: string; text: string };

// Shown inside a section when there is nothing to list, or when loading failed.
export function StatusMessage({ title, text }: Props) {
  return (
    <div className="rounded-xl border border-dashed px-4 py-12 text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
