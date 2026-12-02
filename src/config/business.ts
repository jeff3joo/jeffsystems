export interface BusinessLocation {
  label: string;
  city: string;
  district: string;
  state: string;
  country: string;
  fullLabel: string;
  streetAddress: string;
  postalCode: string;
  mapUrl: string;
  latitude: number | null;
  longitude: number | null;
}

export interface BusinessSocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappE164: string;
  /**
   * Leave empty until an official email address is provided.
   * When populated, email enquiry CTAs activate automatically.
   */
  email: string;
  location: BusinessLocation;
  /**
   * Optional structured opening hours (e.g. "Mo-Sa 09:30-20:00").
   * Leave empty until confirmed.
   */
  openingHours: string[];
  /**
   * Path to the brand logo under /public.
   * If the asset is not present, the header/footer fall back to a restrained typographic mark.
   */
  logoPath: string;
  /**
   * Set to the production origin (e.g. "https://jeffsystems.in") once known.
   * Used for canonical URLs, Open Graph URL, sitemap, and JSON-LD.
   */
  websiteUrl: string;
  socialLinks: BusinessSocialLinks;
}

export const business: BusinessConfig = {
  name: "Jeff Systems",
  shortName: "Jeff Systems",
  tagline: "Computers, Laptops & IT Services",
  phoneDisplay: "+91 94431 14034",
  phoneE164: "+919443114034",
  whatsappE164: "919443114034",
  email: "",
  location: {
    label: "Monday Market",
    city: "Kanniyakumari",
    district: "Kanniyakumari",
    state: "Tamil Nadu",
    country: "India",
    fullLabel: "Monday Market, Kanniyakumari, Tamil Nadu, India",
    streetAddress: "",
    postalCode: "",
    mapUrl: "",
    latitude: null,
    longitude: null,
  },
  openingHours: [],
  logoPath: "/logo/jeff-systems-logo.png",
  websiteUrl: "",
  socialLinks: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
};
