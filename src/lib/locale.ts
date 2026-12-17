import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { isLocale, type Locale } from "@/i18n/routing";

/** Current locale from the root `[locale]` segment; 404s for unknown values. */
export async function currentLocale(): Promise<Locale> {
  const l = await rootLocale();
  if (!l || !isLocale(l)) notFound();
  return l;
}

/** Joins split headline parts — no spaces for Chinese. */
export function joinParts(locale: Locale, ...parts: string[]) {
  return parts.join(locale === "zh-CN" ? "" : " ");
}
