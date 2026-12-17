import { defineRouting } from "next-intl/routing";

export const locales = ["en", "es", "zh-CN"] as const;
export type Locale = (typeof locales)[number];

/**
 * Localized route map. Keys are the internal (English) route names used in code;
 * values are the public URLs per locale. Spanish gets translated slugs for SEO,
 * Simplified Chinese keeps readable English slugs (common practice for zh sites).
 */
export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
  // Persist the chosen language for a year so returning visitors land in it.
  localeCookie: { name: "NEXT_LOCALE", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" },
  // We emit hreflang ourselves via metadata (with x-default), so skip the Link header.
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/services": { en: "/services", es: "/servicios", "zh-CN": "/services" },
    "/portfolio": { en: "/portfolio", es: "/portafolio", "zh-CN": "/portfolio" },
    "/pricing": { en: "/pricing", es: "/precios", "zh-CN": "/pricing" },
    "/about": { en: "/about", es: "/nosotros", "zh-CN": "/about" },
    "/contact": { en: "/contact", es: "/contacto", "zh-CN": "/contact" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
export const appPathnames = Object.keys(routing.pathnames) as AppPathname[];

/** BCP-47 / hreflang value per locale. */
export const hreflang: Record<Locale, string> = { en: "en", es: "es", "zh-CN": "zh-CN" };

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_US", "zh-CN": "zh_CN" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
