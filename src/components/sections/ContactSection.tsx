import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import {
  getDefaultWhatsAppHref,
  getEmailHref,
  getTelHref,
} from "@/lib/contact-links";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  const telHref = getTelHref();
  const whatsappHref = getDefaultWhatsAppHref();
  const emailHref = getEmailHref({ category: "Products & Services" });
  const mapUrl = business.location.mapUrl.trim();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 border border-[var(--color-border)] bg-[var(--color-bg)] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-accent)]">
                Contact &amp; Enquiries
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text)] sm:text-4xl"
              >
                Tell us what you need. We&apos;ll help you take the next step.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
                Call or message {business.name} on WhatsApp to check system
                options, discuss a custom configuration, or enquire about
                repairs, upgrades and CCTV installation.
              </p>

              <dl className="mt-8 grid gap-6 border-t border-[var(--color-border)] pt-7 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-muted)]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                    {business.location.fullLabel}
                  </dd>
                  {mapUrl ? (
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
                    >
                      <span>View Location Map</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>

                <div>
                  <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-muted)]">
                    <Phone
                      className="h-3.5 w-3.5 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>Phone &amp; WhatsApp</span>
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={telHref}
                      className="text-base font-semibold tracking-tight text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      {business.phoneDisplay}
                    </a>
                  </dd>
                  {!emailHref ? (
                    <p className="mt-2 text-xs text-[var(--color-muted)]">
                      Email contact details coming soon.
                    </p>
                  ) : null}
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3.5 border-t border-[var(--color-border)] pt-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-muted)]">
                Start an enquiry
              </p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-strong)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={telHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-raised)]"
              >
                <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Call {business.phoneDisplay}</span>
              </a>

              {emailHref ? (
                <a
                  href={emailHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[var(--color-border)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]"
                >
                  <Mail className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>Send Email Enquiry</span>
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
