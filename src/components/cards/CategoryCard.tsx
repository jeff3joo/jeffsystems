import Image from "next/image";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import { ProductCategory } from "@/data/categories";
import {
  getCategoryWhatsAppHref,
  getEmailHref,
} from "@/lib/contact-links";
import { Reveal } from "@/components/ui/Reveal";

interface CategoryCardProps {
  category: ProductCategory;
  spanClass: string;
  horizontal?: boolean;
  delay?: number;
}

export function CategoryCard({
  category,
  spanClass,
  horizontal = false,
  delay = 0,
}: CategoryCardProps) {
  const whatsappHref = getCategoryWhatsAppHref(category.title);
  const emailHref = getEmailHref({
    subject: `Enquiry for ${business.name} — ${category.title}`,
    category: category.title,
  });

  return (
    <Reveal className={spanClass} delay={delay}>
      <article
        className={`group flex h-full flex-col border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-raised)] ${
          horizontal ? "lg:grid lg:grid-cols-12" : ""
        }`}
      >
        <div
          className={`relative overflow-hidden bg-[var(--color-bg)] ${
            horizontal
              ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[300px]"
              : "aspect-[16/10]"
          }`}
        >
          <Image
            src={category.imagePath}
            alt={category.imageAlt}
            fill
            sizes={
              horizontal
                ? "(max-width: 1024px) 100vw, 35vw"
                : "(max-width: 768px) 100vw, 45vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[var(--color-surface)]/25"
          />
          <span className="absolute top-3 left-3 border border-[var(--color-border-strong)] bg-[var(--color-bg)]/85 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent)] backdrop-blur-sm">
            {category.index}
          </span>
        </div>

        <div
          className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
            horizontal ? "lg:col-span-6" : ""
          }`}
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-muted)]">
              {category.subtitle}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-text)] sm:text-2xl">
              {category.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {category.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {category.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-[var(--color-border)] bg-[var(--color-bg)]/60 px-2.5 py-1 text-xs text-[var(--color-text)]/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${category.title} on WhatsApp`}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold tracking-wide text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-strong)]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {emailHref ? (
              <a
                href={emailHref}
                aria-label={`Email enquiry about ${category.title}`}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Email</span>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
