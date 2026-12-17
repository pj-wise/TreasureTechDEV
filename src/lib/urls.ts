import { getPathname } from "@/i18n/navigation";
import { type AppPathname, type Locale, locales, routing } from "@/i18n/routing";
import { site } from "@/config/site";

/** Absolute, localized URL for an internal route, e.g. ("es", "/pricing") → https://…/es/precios */
export function absoluteUrl(locale: Locale, href: AppPathname): string {
  const path = getPathname({ locale, href });
  return `${site.url}${path === "/" ? "" : path}`;
}

/** hreflang alternates for a route, including x-default → default locale. */
export function languageAlternates(href: AppPathname): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const l of locales) entries[l] = absoluteUrl(l, href);
  entries["x-default"] = absoluteUrl(routing.defaultLocale, href);
  return entries;
}
