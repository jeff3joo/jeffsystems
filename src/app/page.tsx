import fs from "node:fs";
import path from "node:path";
import { business } from "@/config/business";
import { getComputerStoreJsonLd } from "@/lib/structured-data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileQuickActions } from "@/components/layout/MobileQuickActions";
import { HeroSection } from "@/components/sections/HeroSection";
import { CategorySection } from "@/components/sections/CategorySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyJeffSystemsSection } from "@/components/sections/WhyJeffSystemsSection";
import { ContactSection } from "@/components/sections/ContactSection";

function checkLogoAssetExists(): boolean {
  const relativePath = business.logoPath.replace(/^\/+/, "");
  if (!relativePath) {
    return false;
  }
  const fullPath = path.join(process.cwd(), "public", relativePath);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasLogoAsset = checkLogoAssetExists();
  const structuredData = getComputerStoreJsonLd();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--color-accent-ink)]"
      >
        Skip to main content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <SiteHeader hasLogoAsset={hasLogoAsset} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <CategorySection />
        <ServicesSection />
        <WhyJeffSystemsSection />
        <ContactSection />
      </main>

      <SiteFooter hasLogoAsset={hasLogoAsset} />
      <MobileQuickActions />
    </>
  );
}
