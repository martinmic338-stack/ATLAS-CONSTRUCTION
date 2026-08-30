import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/a-propos", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const page of pages) {
    entries.push({
      url: `${siteUrl}${page.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: page.priority,
      alternates: {
        languages: {
          fr: `${siteUrl}${page.path}`,
          en: `${siteUrl}/en${page.path === "" ? "" : page.path}`,
        },
      },
    });
  }

  return entries;
}
