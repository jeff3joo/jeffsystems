import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceItem } from "@/components/cards/ServiceItem";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="services-heading">
          <SectionHeading
            eyebrow="IT & Technical Services"
            title="Repair, upgrades, software support and CCTV installation."
            description="Practical service enquiries for laptops, desktops, home and shop security cameras, and everyday connectivity—handled directly with the shop."
            align="split"
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ServiceItem
              key={service.id}
              service={service}
              delay={Math.min(idx * 0.04, 0.16)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
