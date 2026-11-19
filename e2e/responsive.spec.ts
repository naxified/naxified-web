import { expect, test } from "@playwright/test";

// The artboard is 1440px wide; below that the page must reflow, never scroll sideways.
for (const width of [390, 768, 1024, 1280]) {
  test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(width);
  });
}

test.describe("phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("opens from the menu button and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open the menu" });
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
    await toggle.click();
    const sheet = page.locator("#m-nav");
    await expect(sheet).toBeVisible();
    await expect(sheet.getByRole("link", { name: "Website Development" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Close the menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(sheet).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Open the menu" })).toBeFocused();
  });

  test("shows the service showcase under the tabs", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#svc-panel .sv-card")).toBeVisible();
  });
});
