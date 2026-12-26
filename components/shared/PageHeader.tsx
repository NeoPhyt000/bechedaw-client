type Props = { title: string; text: string };

// The heading area at the top of the simple pages.
export function PageHeader({ title, text }: Props) {
  return (
    <div className="bg-secondary">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 lg:py-14">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
