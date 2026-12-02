import Image from "next/image";
import { business } from "@/config/business";

interface BrandLogoProps {
  hasLogoAsset: boolean;
  className?: string;
}

export function BrandLogo({ hasLogoAsset, className = "" }: BrandLogoProps) {
  if (hasLogoAsset) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#F4F6F8] p-1">
          <Image
            src={business.logoPath}
            alt={`${business.name} logo`}
            width={36}
            height={36}
            className="h-full w-full object-contain"
            priority
          />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-text)]">
            {business.name}
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--color-muted)]">
            {business.location.label}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] font-mono text-xs font-semibold tracking-tight text-[var(--color-accent)]"
      >
        JS
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-text)]">
          {business.name}
        </span>
        <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--color-muted)]">
          {business.location.label}
        </span>
      </span>
    </span>
  );
}
