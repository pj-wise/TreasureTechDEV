import { expect, test } from "@playwright/test";

test("language switcher changes locale, keeps the page and persists the choice", async ({ page, isMobile }) => {
  await page.goto("/en/pricing");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("button", { name: "Español", exact: true }).click();
  } else {
    const trigger = page.getByRole("button", { name: /^Language/ });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.locator("header").getByRole("button", { name: "Español", exact: true }).click();
  }
  await expect(page).toHaveURL(/\/es\/precios$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("h1:visible")).toContainText(/precios/i);

  const cookie = (await page.context().cookies()).find((c) => c.name === "NEXT_LOCALE");
  expect(cookie?.value).toBe("es");
  expect(await page.evaluate(() => localStorage.getItem("tt-locale"))).toBe("es");

  // Returning to the bare domain lands in the saved language.
  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
});

test("desktop language menu is keyboard operable", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/en");
  const trigger = page.getByRole("button", { name: /^Language/ });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("header").getByRole("button", { name: "English", exact: true })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("header").getByRole("button", { name: "Español", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("Simplified Chinese content renders", async ({ page }) => {
  await page.goto("/zh-CN");
  await expect(page.locator("h1")).toContainText("愿景");
});
