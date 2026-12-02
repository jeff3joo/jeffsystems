import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { navLinks } from "@/data/services";
import {
  getDefaultWhatsAppHref,
  getEmailHref,
  getTelHref,
} from "@/lib/contact-links";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface SiteFooterProps {
  hasLogoAsset: boolean;
}

export function SiteFooter({ hasLogoAsset }: SiteFooterProps) {
  const telHref = getTelHref();
  const whatsappHref = getDefaultWhatsAppHref();
  const emailHref = getEmailHref();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center">
              <BrandLogo hasLogoAsset={hasLogoAsset} />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
              {business.tagline}. Enquiry-led computer, laptop, workstation,
              accessory and CCTV support in {business.location.fullLabel}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--color-muted)]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[var(--color-text)]/85 transition-colors hover:text-[var(--color-accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--color-muted)]">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-[var(--color-muted)]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{business.location.fullLabel}</span>
              </li>
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{business.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              {emailHref ? (
                <li>
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>{business.email}</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {business.name}. {business.location.label},{" "}
            {business.location.city}.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase">
            Enquiries by Phone &amp; WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}
