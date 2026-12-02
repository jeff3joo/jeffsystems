import Image from "next/image";
import { ArrowDownRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { getDefaultWhatsAppHref, getTelHref } from "@/lib/contact-links";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  const telHref = getTelHref();
  const whatsappHref = getDefaultWhatsAppHref();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal y={10}>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Computing • Technology • Support
              </p>

              <h1
                id="hero-heading"
                className="mt-4 text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]"
              >
                Technology that
                <br />
                works for you.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                Computers, laptops, accessories and dependable technology
                services—all backed by direct, personal support from{" "}
                {business.name}.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-strong)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={telHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-raised)]"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>Call {business.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    {business.location.label}, {business.location.city}
                  </span>
                </span>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-1 font-mono tracking-wider uppercase text-[var(--color-text)]/85 transition-colors hover:text-[var(--color-accent)]"
                >
                  <span>Explore categories</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08} y={14}>
              <div className="relative border border-[var(--color-border)] bg-[var(--color-surface)]">
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Image
                    src="/images/hero-workstation.jpg"
                    alt="Matte-black desktop workstation and thin-bezel monitor on a dark studio desk at Jeff Systems"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[var(--color-bg)]/55 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--color-muted)]">
                  <span>Workstations • Laptops • Service</span>
                  <span className="text-[var(--color-accent)]">
                    CCTV &amp; Upgrades
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
