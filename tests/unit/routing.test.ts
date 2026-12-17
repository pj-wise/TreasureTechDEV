import { describe, expect, it } from "vitest";
import { appPathnames, locales } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/lib/urls";
import sitemap from "@/app/sitemap";
import { site } from "@/config/site";

describe("localized URLs", () => {
  it("builds localized, prefixed URLs", () => {
    expect(absoluteUrl("en", "/")).toBe(`${site.url}/en`);
    expect(absoluteUrl("es", "/pricing")).toBe(`${site.url}/es/precios`);
    expect(absoluteUrl("es", "/portfolio")).toBe(`${site.url}/es/portafolio`);
    expect(absoluteUrl("zh-CN", "/about")).toBe(`${site.url}/zh-CN/about`);
  });

  it("emits hreflang alternates for every locale plus x-default", () => {
    const alt = languageAlternates("/contact");
    expect(Object.keys(alt).sort()).toEqual(["en", "es", "x-default", "zh-CN"]);
    expect(alt["x-default"]).toBe(alt.en);
    expect(alt.es).toBe(`${site.url}/es/contacto`);
  });

  it("sitemap lists every page in every locale with alternates", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(appPathnames.length * locales.length);
    for (const e of entries) expect(Object.keys(e.alternates?.languages ?? {})).toHaveLength(4);
    expect(new Set(entries.map((e) => e.url)).size).toBe(entries.length);
  });
});
