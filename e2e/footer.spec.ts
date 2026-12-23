import { expect, test } from "@playwright/test";

// The green hills footer: at the end of a page the wordmark has risen into place and the legal line stands on the grass.
for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`stands complete at the end of the page at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/contact");
    const footer = page.locator(".hp > footer");
    await expect(async () => {
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      const name = await footer.locator(".fname").evaluate((el) => getComputedStyle(el).translate);
      expect(name).toMatch(/^(none|0px)$/);
    }).toPass();
    const legal = footer.getByRole("link", { name: "Privacy Policy" });
    await expect(legal).toBeInViewport();
    await expect(footer.locator(".legal")).toHaveCSS("opacity", "1");
  });
}
