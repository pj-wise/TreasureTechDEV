import type { MetadataRoute } from "next";
import { appPathnames, locales } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/lib/urls";

const priority: Record<string, number> = { "/": 1, "/services": 0.9, "/pricing": 0.9, "/portfolio": 0.8, "/contact": 0.8, "/about": 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  return appPathnames.flatMap((href) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      changeFrequency: "monthly" as const,
      priority: priority[href] ?? 0.5,
      alternates: { languages: languageAlternates(href) },
    })),
  );
}
