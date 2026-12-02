"use client";

import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { business } from "@/config/business";
import { navLinks } from "@/data/services";
import { getDefaultWhatsAppHref, getTelHref } from "@/lib/contact-links";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface SiteHeaderProps {
  hasLogoAsset: boolean;
}

export function SiteHeader({ hasLogoAsset }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const telHref = getTelHref();
  const whatsappHref = getDefaultWhatsAppHref();

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        isScrolled
          ? "border-b border-[var(--color-border)] bg-[var(--color-bg)]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[var(--color-bg)]/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#top"
          aria-label={`${business.name} — Back to top`}
          className="inline-flex min-h-[44px] items-center rounded-sm py-1"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo hasLogoAsset={hasLogoAsset} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={telHref}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium tracking-wide text-[var(--color-text)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-raised)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{business.phoneDisplay}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold tracking-wide text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-strong)]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-raised)] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[var(--color-border)]/60 py-2.5 text-base font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={telHref}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] px-3 py-2.5 text-sm font-medium text-[var(--color-text)]"
              >
                <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--color-accent)] px-3 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
