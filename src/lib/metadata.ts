import type { Metadata } from "next";
import { business } from "@/config/business";

const SITE_TITLE = `${business.name} | Computers, Laptops & IT Services in ${business.location.city}`;
const SITE_DESCRIPTION = `Explore computers, laptops, gaming and editing systems, accessories, used computers, computer services and CCTV installation at ${business.name}, ${business.location.label}, ${business.location.city}. Call or WhatsApp for enquiries.`;

export function getSiteMetadata(): Metadata {
  const origin = business.websiteUrl.trim();
  const hasOrigin = origin.length > 0;

  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    keywords: [
      `computer shop in ${business.location.city}`,
      `laptop sales in ${business.location.city}`,
      `desktop computers in ${business.location.city}`,
      `gaming PC enquiries in ${business.location.city}`,
      "video editing workstation",
      "used laptops and computers",
      "computer accessories",
      "laptop service and desktop service",
      `CCTV installation in ${business.location.city}`,
      `computer shop near ${business.location.label}`,
    ],
    ...(hasOrigin
      ? {
          metadataBase: new URL(origin),
          alternates: {
            canonical: "/",
          },
        }
      : {}),
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      ...(hasOrigin ? { url: origin } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
