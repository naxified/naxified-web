import { expect, test } from "@playwright/test";

test.describe("Reviews", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/reviews");
  });

  test("shows the banner, the featured review, seven videos and the written reviews, and marks Reviews current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Five-Star");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Reviews" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("heading", { name: /Best Website Designer/ })).toBeVisible();
    await expect(page.locator(".rx-vc")).toHaveCount(7);
    await expect(page.locator(".rx-w")).toHaveCount(7);
    // the artboard's placeholder for the missing profile links never reaches the page
    await expect(page.getByText("[needs:")).toHaveCount(0);
  });

  test("opens every video on Vimeo in a new tab", async ({ page }) => {
    const videos = page.locator(".rx-vc");
    for (const video of await videos.all()) {
      await expect(video).toHaveAttribute("href", /^https:\/\/vimeo\.com\/\d+$/);
      await expect(video).toHaveAttribute("target", "_blank");
    }
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/reviews");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
