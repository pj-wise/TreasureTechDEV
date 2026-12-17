import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredProjects, projects } from "@/content/portfolio";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import zh from "@/messages/zh-CN.json";

describe("portfolio data", () => {
  it("contains the eight provided projects", () => {
    expect(projects.map((p) => p.name)).toEqual(
      expect.arrayContaining(["The Concours Garage", "Equinox Tinting", "INDVL Auto", "PJ Wise", "Ntense Car Wraps", "AllCar", "Hyatt Services", "Debbie Motors"]),
    );
    expect(projects).toHaveLength(8);
  });

  it("has unique slugs and https URLs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) expect(new URL(p.url).protocol).toBe("https:");
  });

  it("has localized category + summary for every project in every locale", () => {
    for (const messages of [en, es, zh]) {
      const dict = messages.portfolio.projects as Record<string, { category: string; summary: string }>;
      for (const p of projects) {
        expect(dict[p.slug]?.category, p.slug).toBeTruthy();
        expect(dict[p.slug]?.summary, p.slug).toBeTruthy();
      }
    }
  });

  it("ships a thumbnail for every project that shows one", () => {
    for (const p of projects.filter((x) => x.image)) {
      for (const v of ["desktop", "mobile"]) {
        expect(fs.existsSync(path.join("public/portfolio", `${p.slug}-${v}.webp`)), `${p.slug}-${v}`).toBe(true);
      }
    }
  });

  it("never puts a raw URL in display copy", () => {
    for (const messages of [en, es, zh]) {
      expect(JSON.stringify(messages.portfolio)).not.toMatch(/https?:\/\/|www\.|\.vercel\.app/);
    }
  });

  it("features up to four live projects on the home page", () => {
    expect(featuredProjects.length).toBeGreaterThan(0);
    expect(featuredProjects.length).toBeLessThanOrEqual(4);
    for (const p of featuredProjects) expect(p.live).toBe(true);
  });
});
