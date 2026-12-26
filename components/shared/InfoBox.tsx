type Props = { title: string; id?: string; children: React.ReactNode };

// A white box with a heading, used on the details pages.
export function InfoBox({ title, id, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}
