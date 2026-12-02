import { business } from "@/config/business";
import { trustPillars } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

export function WhyJeffSystemsSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-accent)]">
              Why {business.name}
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text)] sm:text-4xl"
            >
              Straightforward advice and local support in {business.location.label}.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
              Choosing a computer, planning an upgrade or arranging a CCTV setup
              should not mean sorting through guesswork. We focus on clear,
              direct conversations so you know what fits your work and budget
              before you decide.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {trustPillars.map((pillar, idx) => (
                <Reveal key={pillar.id} delay={idx * 0.05}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xs tracking-[0.16em] text-[var(--color-accent)]">
                        {pillar.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold tracking-tight text-[var(--color-text)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
