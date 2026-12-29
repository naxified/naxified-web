import { expect, test, type Page } from "@playwright/test";

// The squares that slide with the mouse over photos (client request, after noman.design): a canvas lies over the
// photo only while they move, and at rest the page is as it was.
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

test("the squares show the same picture on a sharp screen", async ({ browser }) => {
  const context = await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  // every crop the effect reads: a covered picture always keeps the file's full width or its full height
  await page.addInitScript(() => {
    const read = window.createImageBitmap.bind(window) as (...args: unknown[]) => Promise<ImageBitmap>;
    const crops: boolean[] = [];
    Object.assign(window, {
      crops,
      createImageBitmap: async (...args: unknown[]) => {
        if (args.length > 2) {
          const file = await read(args[0]);
          const [, , , w, h] = args as number[];
          crops.push(Math.abs((w ?? 0) - file.width) < 1 || Math.abs((h ?? 0) - file.height) < 1);
        }
        return read(...args);
      },
    });
  });
  await page.goto("/about");
  await sweep(page, ".xt-c .in img");
  const crops = await page.evaluate(() => (window as unknown as { crops: boolean[] }).crops);
  expect(crops.length).toBeGreaterThan(0);
  expect(crops).not.toContain(false);
  await context.close();
});

for (const [name, path, picture] of [
  ["project screenshots", "/projects/gpa-llp", ".p-tall img"],
  ["video covers", "/reviews", ".rx-fv img"],
] as const) {
  test(`${name} stay still`, async ({ page }) => {
    await page.goto(path);
    await expect(sweep(page, picture)).rejects.toThrow();
  });
}

test("nothing moves with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await expect(sweep(page, ".xt-c .in img")).rejects.toThrow();
});
