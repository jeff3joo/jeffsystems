interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  if (align === "split" && description) {
    return (
      <div className="grid gap-6 border-b border-[var(--color-border)] pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-accent)]">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text)] sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-accent)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
