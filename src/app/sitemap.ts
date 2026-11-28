import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/company";
import { GASES } from "@/lib/gases";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/catalog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/contacts`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...GASES.map((g) => ({
      url: `${SITE_URL}/gazy/${g.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: g.priority ? 0.9 : 0.8,
    })),
  ];
}
