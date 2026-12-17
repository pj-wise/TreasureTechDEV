import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import zh from "@/messages/zh-CN.json";
import { pricing } from "@/content/pricing";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

function flatten(obj: Json, prefix = ""): Record<string, string> {
  if (typeof obj === "string") return { [prefix]: obj };
  if (Array.isArray(obj)) return Object.assign({}, ...obj.map((v, i) => flatten(v, `${prefix}[${i}]`)));
  if (obj && typeof obj === "object") return Object.assign({}, ...Object.entries(obj).map(([k, v]) => flatten(v, prefix ? `${prefix}.${k}` : k)));
  return {};
}

/** Top-level ICU argument names, e.g. "{count, plural, ...}" → count, "{name}" → name. */
function icuArgs(s: string) {
  return [...s.matchAll(/\{\s*([a-zA-Z]+)\s*(?:[,}])/g)].map((m) => m[1]).filter((a) => !["one", "other", "few", "many", "zero", "two"].includes(a)).sort();
}

const base = flatten(en as Json);
const locales = { es: flatten(es as Json), "zh-CN": flatten(zh as Json) };

describe("translations", () => {
  for (const [locale, msgs] of Object.entries(locales)) {
    it(`${locale} has exactly the same keys as en`, () => {
      expect(Object.keys(msgs).sort()).toEqual(Object.keys(base).sort());
    });

    it(`${locale} keeps every ICU placeholder`, () => {
      for (const [key, value] of Object.entries(base)) {
        expect(new Set(icuArgs(msgs[key] ?? "")), key).toEqual(new Set(icuArgs(value)));
      }
    });

    it(`${locale} has no empty strings`, () => {
      for (const [key, value] of Object.entries(msgs)) expect(value.trim(), key).not.toBe("");
    });
  }
});

describe("pricing copy matches src/content/pricing.ts", () => {
  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
  for (const [locale, msgs] of Object.entries({ en: base, ...locales })) {
    it(`${locale}`, () => {
      expect(msgs["pricing.remake.price"]).toBe(fmt(pricing.remake.price));
      expect(msgs["pricing.remake.hosting"]).toContain(fmt(pricing.remake.hostingPerYear));
      expect(msgs["pricing.maintenance.monthly.price"]).toBe(fmt(pricing.maintenance.monthly));
      expect(msgs["pricing.maintenance.hourly.price"]).toBe(fmt(pricing.maintenance.hourly));
      for (const tier of ["starter", "business", "growth"] as const) {
        const range = msgs[`pricing.custom.tiers.${tier}.range`];
        expect(range).toContain(fmt(pricing.custom[tier].min));
        expect(range).toContain(fmt(pricing.custom[tier].max));
      }
    });
  }
});
