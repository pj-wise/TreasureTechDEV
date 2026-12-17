import { expect, test } from "@playwright/test";

const pages = [
  { en: "/en", es: "/es", zh: "/zh-CN" },
  { en: "/en/services", es: "/es/servicios", zh: "/zh-CN/services" },
  { en: "/en/portfolio", es: "/es/portafolio", zh: "/zh-CN/portfolio" },
  { en: "/en/pricing", es: "/es/precios", zh: "/zh-CN/pricing" },
  { en: "/en/about", es: "/es/nosotros", zh: "/zh-CN/about" },
  { en: "/en/contact", es: "/es/contacto", zh: "/zh-CN/contact" },
];

test.describe("routing & metadata", () => {
  test.skip(({ isMobile }) => isMobile, "metadata is viewport-independent");

  for (const group of pages) {
    for (const [loc, path] of Object.entries(group)) {
      test(`${path} renders with correct lang, canonical and hreflang`, async ({ page }) => {
        const res = await page.goto(path);
        expect(res?.status()).toBe(200);
        await expect(page.locator("html")).toHaveAttribute("lang", loc === "zh" ? "zh-CN" : loc);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("h1")).toBeVisible();

        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        expect(new URL(canonical!).pathname).toBe(path);

        const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) =>
          Object.fromEntries(els.map((e) => [e.getAttribute("hreflang"), new URL(e.getAttribute("href")!).pathname])),
        );
        expect(alternates).toEqual({ en: group.en, es: group.es, "zh-CN": group.zh, "x-default": group.en });

        expect((await page.title()).length).toBeGreaterThan(10);
        expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\.png$/);
        await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
      });
    }
  }

  test("root negotiates language from Accept-Language", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "es-MX", extraHTTPHeaders: { "Accept-Language": "es-MX,es;q=0.9" } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await ctx.close();
  });

  test("unknown pages return a localized 404", async ({ page }) => {
    const res = await page.goto("/es/no-existe");
    expect(res?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("JSON-LD is valid and describes the business", async ({ page }) => {
    await page.goto("/en/pricing");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const parsed = blocks.map((b) => JSON.parse(b));
    const graph = parsed.find((p) => p["@graph"])["@graph"];
    const biz = graph.find((n: { "@type": string }) => n["@type"] === "ProfessionalService");
    expect(biz).toMatchObject({ name: "Treasure Tech", email: "info@treasuretech.dev", telephone: "+18478099721" });
    expect(parsed.some((p) => p["@type"] === "FAQPage")).toBe(true);
    expect(parsed.some((p) => p["@type"] === "BreadcrumbList")).toBe(true);
  });

  test("sitemap, robots and manifest are served", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap.match(/<url>/g)).toHaveLength(18);
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
    const manifest = await (await request.get("/manifest.webmanifest")).json();
    expect(manifest).toMatchObject({ display: "standalone", theme_color: "#050505" });
    expect(manifest.icons.some((i: { purpose: string }) => i.purpose === "maskable")).toBe(true);
  });
});
