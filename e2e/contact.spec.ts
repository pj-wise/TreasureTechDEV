import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test("validates required fields accessibly", async ({ page }) => {
    await page.goto("/en/contact");
    await page.getByRole("button", { name: "Send inquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByLabel(/^Your name/)).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("alert").filter({ hasText: "Please fix" })).toBeFocused();
  });

  test("pre-selects the project type from a pricing CTA", async ({ page }) => {
    await page.goto("/en/pricing");
    await page.getByRole("link", { name: "Request a remake" }).first().click();
    await expect(page).toHaveURL(/\/en\/contact\?type=remake/);
    await expect(page.getByLabel(/^Project type/)).toHaveValue("remake");
  });

  test("submits and shows the success state", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { ok: true } }));
    await page.goto("/en/contact");
    await page.getByLabel(/^Your name/).fill("Ada Lovelace");
    await page.getByLabel(/^Email/).fill("ada@example.com");
    await page.getByLabel(/^Project type/).selectOption("software");
    await page.getByLabel(/^Project details/).fill("An internal tool to manage quotes and scheduling.");
    await page.getByText("You can reach me about this inquiry").click();
    await page.getByRole("button", { name: "Send inquiry" }).click();
    await expect(page.getByRole("status")).toContainText("Inquiry received.");
  });

  test("shows a recoverable error when delivery fails", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 503, json: { ok: false } }));
    await page.goto("/es/contacto");
    await page.locator('input[autocomplete="name"]').fill("Ana García");
    await page.locator('input[type="email"]').fill("ana@example.com");
    await page.locator("select").first().selectOption("remake");
    await page.locator("textarea").fill("Quiero renovar el sitio web de mi negocio familiar.");
    await page.locator('input[type="checkbox"][name="consent"]').check();
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("form").getByRole("alert")).toContainText("info@treasuretech.dev");
  });
});
