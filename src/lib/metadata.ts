import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { type AppPathname, type Locale, locales, ogLocale } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "./urls";

type PageKey = "home" | "services" | "portfolio" | "pricing" | "about" | "contact";

const pagePath: Record<PageKey, AppPathname> = {
  home: "/",
  services: "/services",
  portfolio: "/portfolio",
  pricing: "/pricing",
  about: "/about",
  contact: "/contact",
};

/** Per-page metadata: localized title/description, canonical, hreflang, Open Graph and Twitter. */
export async function pageMetadata(locale: Locale, page: PageKey): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const href = pagePath[page];
  const url = absoluteUrl(locale, href);

  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(href) },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${t("tagline")}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
