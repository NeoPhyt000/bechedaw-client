type Props = { title: string; text?: string; children?: React.ReactNode };

// The heading of a dashboard page. Buttons can be passed as children.
export function PageTitle({ title, text, children }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {text && <p className="mt-1 text-muted-foreground">{text}</p>}
      </div>
      {children}
    </div>
  );
}
