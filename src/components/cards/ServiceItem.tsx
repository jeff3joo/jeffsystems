import {
  ArrowUpRight,
  Camera,
  Cpu,
  Laptop,
  Network,
  Terminal,
  Wrench,
} from "lucide-react";
import { ServiceIconName, ServiceItemData } from "@/data/services";
import { getServiceWhatsAppHref } from "@/lib/contact-links";
import { Reveal } from "@/components/ui/Reveal";

const ICON_MAP: Record<ServiceIconName, typeof Wrench> = {
  wrench: Wrench,
  cpu: Cpu,
  terminal: Terminal,
  camera: Camera,
  network: Network,
  laptop: Laptop,
};

interface ServiceItemProps {
  service: ServiceItemData;
  delay?: number;
}

export function ServiceItem({ service, delay = 0 }: ServiceItemProps) {
  const Icon = ICON_MAP[service.icon];
  const whatsappHref = getServiceWhatsAppHref(service.title);

  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-raised)] sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-accent)]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-muted)]">
              {service.categoryLabel}
            </span>
          </div>

          <h3 className="mt-5 text-lg font-semibold tracking-tight text-[var(--color-text)] sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
            {service.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--color-border)] pt-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${service.title} on WhatsApp`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-strong)]"
          >
            <span>Enquire for {service.title}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
