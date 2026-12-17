import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const paths = ["/en", "/en/services", "/en/portfolio", "/en/pricing", "/en/about", "/en/contact", "/zh-CN", "/es/precios"];

test.describe("accessibility (axe, WCAG 2.2 AA)", () => {
  for (const path of paths) {
    test(`${path} has no serious violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
    });
  }
});

test("skip link moves focus to main content", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("reduced motion: content is fully visible without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const hidden = await page.locator("[data-reveal], [data-reveal-load]").evaluateAll(
    (els) => els.filter((e) => getComputedStyle(e).opacity !== "1" || getComputedStyle(e).animationName !== "none").length,
  );
  expect(hidden).toBe(0);
});

test("no horizontal overflow", async ({ page }) => {
  for (const path of ["/en", "/es/precios", "/zh-CN/services", "/es/portafolio", "/en/contact"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true);
  }
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile);

  test("full-screen menu opens, traps focus and closes with Escape", async ({ page }) => {
    await page.goto("/en");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    expect(await page.locator("#main").evaluate((m) => (m as HTMLElement).inert)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("menu links navigate", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/en\/pricing$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
  });

  test("sticky CTA appears after scrolling", async ({ page }) => {
    await page.goto("/en/services");
    const bar = page.getByRole("link", { name: "Start a project" }).last();
    await page.mouse.wheel(0, 1600);
    await expect(bar).toBeInViewport();
  });
});

test("PWA: service worker and offline fallback are served", async ({ request }) => {
  const sw = await request.get("/sw.js");
  expect(sw.ok()).toBe(true);
  expect(sw.headers()["content-type"]).toContain("javascript");
  const body = await sw.text();
  expect(body).toContain("offline.html");
  const offline = await request.get("/offline.html");
  expect(offline.ok()).toBe(true);
  expect(await offline.text()).toContain("offline");
});

test("motion: reveal animations are active when motion is allowed", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto("/en");
  const animated = await page.locator("[data-reveal-load]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).animationName !== "none").length);
  expect(animated).toBeGreaterThan(0);
  await ctx.close();
});
