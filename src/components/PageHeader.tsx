export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-border/60 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-14 text-center md:py-20">
        <p className="text-lg text-cafe-brown sm:text-xl" style={{ fontFamily: "var(--font-script)" }}>
          {eyebrow}
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold sm:text-5xl">{title}</h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}