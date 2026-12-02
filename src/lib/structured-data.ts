import { business } from "@/config/business";

export function getComputerStoreJsonLd(): Record<string, unknown> {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: `${business.location.label}, ${business.location.city}`,
    addressRegion: business.location.state,
    addressCountry: business.location.country,
  };

  if (business.location.streetAddress.trim()) {
    address.streetAddress = business.location.streetAddress.trim();
  }
  if (business.location.postalCode.trim()) {
    address.postalCode = business.location.postalCode.trim();
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    name: business.name,
    telephone: business.phoneE164,
    address,
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${business.location.city}, ${business.location.state}`,
    },
  };

  if (business.websiteUrl.trim()) {
    schema.url = business.websiteUrl.trim();
  }

  if (business.email.trim()) {
    schema.email = business.email.trim();
  }

  if (business.openingHours.length > 0) {
    schema.openingHours = business.openingHours;
  }

  if (
    business.location.latitude !== null &&
    business.location.longitude !== null
  ) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: business.location.latitude,
      longitude: business.location.longitude,
    };
  }

  const sameAs = Object.values(business.socialLinks)
    .map((url) => url.trim())
    .filter(Boolean);

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}
