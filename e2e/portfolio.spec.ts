import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("shows all projects, names are links, no raw URLs visible", async ({ page }) => {
    await page.goto("/en/portfolio");
    const cards = page.locator("main article");
    await expect(cards).toHaveCount(8);

    const concours = page.getByRole("link", { name: /The Concours Garage/ });
    await expect(concours).toHaveAttribute("href", "https://concoursgarage.vercel.app/");
    await expect(concours).toHaveAttribute("target", "_blank");
    await expect(concours).toHaveAttribute("rel", /noopener/);

    const visibleText = (await cards.allInnerTexts()).join("\n") + (await page.locator("main h1").innerText());
    expect(visibleText).not.toMatch(/https?:\/\/|www\.|\.vercel\.app|\.com\b|\.dev\b/);
  });

  test("category filter narrows the grid and announces the count", async ({ page }) => {
    await page.goto("/en/portfolio");
    await page.getByRole("button", { name: "Services", exact: true }).click();
    await expect(page.getByRole("button", { name: "Services", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("main article")).toHaveCount(1);
    await expect(page.getByText("1 project", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "All work" }).click();
    await expect(page.locator("main article")).toHaveCount(8);
  });

  test("home page previews featured work and links to the portfolio", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("#work-title")).toBeVisible();
    await page.getByRole("link", { name: "See the full portfolio" }).click();
    await expect(page).toHaveURL(/\/en\/portfolio$/);
  });
});
