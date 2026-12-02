import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = business.websiteUrl.trim().replace(/\/+$/, "");

  if (!origin) {
    return [];
  }

  return [
    {
      url: origin,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
