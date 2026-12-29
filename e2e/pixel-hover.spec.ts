import { expect, test, type Page } from "@playwright/test";

// The squares that slide with the mouse over pictures (client request, after noman.design): a canvas lies over the
// picture only while they move, and at rest the page is as it was.
const canvas = "main img + canvas[aria-hidden='true']";

async function sweep(page: Page, selector: string) {
  const picture = page.locator(selector).first();
  await picture.scrollIntoViewIfNeeded();
  await expect(picture).toHaveJSProperty("complete", true);
  await expect(async () => {
    const box = await picture.boundingBox();
    if (!box) throw new Error("no picture");
    const y = box.y + Math.min(box.height, 400) / 2;
    for (let i = 0; i <= 8; i++) await page.mouse.move(box.x + box.width * (0.2 + i * 0.07), y);
    await expect(page.locator(canvas)).toHaveCount(1, { timeout: 300 });
  }).toPass({ timeout: 8000 });
}

test("a picture's squares follow the mouse and settle when it leaves", async ({ page }) => {
  await page.goto("/about");
  await sweep(page, ".xt-c .in img");
  await page.mouse.move(2, 2);
  await expect(page.locator(canvas)).toHaveCount(0);
});

test("the banner's meadow stays still", async ({ page }) => {
  await page.goto("/");
  for (let i = 0; i <= 12; i++) await page.mouse.move(200 + i * 60, 500);
  await expect(page.locator(".g-hero .bg canvas")).toHaveCount(0);
});

test("nothing moves with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await expect(sweep(page, ".xt-c .in img")).rejects.toThrow();
});
