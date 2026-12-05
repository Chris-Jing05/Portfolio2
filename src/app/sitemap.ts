import type { MetadataRoute } from "next";
import { categoryPages, projectPages } from "@/data/gallery";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...categoryPages.flatMap((c) => [`/${c.slug}`, ...projectPages(c).map((p) => `/${c.slug}/${p.id}`)]).map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
