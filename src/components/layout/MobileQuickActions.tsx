"use client";

import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { getDefaultWhatsAppHref, getTelHref } from "@/lib/contact-links";

export function MobileQuickActions() {
  const telHref = getTelHref();
  const whatsappHref = getDefaultWhatsAppHref();

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border-strong)] bg-[var(--color-bg)]/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={telHref}
          aria-label={`Call ${business.name} at ${business.phoneDisplay}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-2.5 text-sm font-medium text-[var(--color-text)] active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${business.name} on WhatsApp`}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--color-accent)] px-3 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)] active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
