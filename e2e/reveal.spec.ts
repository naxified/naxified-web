import { expect, test } from "@playwright/test";

// The site-wide scroll reveal: what is below the fold starts hidden and comes into view once scrolled to;
// nothing is left hidden at the end of the page.
for (const path of ["/", "/services"]) {
  test(`reveals everything on ${path} as it is scrolled into view`, async ({ page }) => {
    // Home is a long walk: 28 of the usual 30 seconds on GitHub's runner
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    await expect.poll(() => page.locator(".rv").count()).toBeGreaterThan(5);
    // the page grows as the sections below render on approach, so walk until the real end
    for (let y = 0; y < (await page.evaluate(() => document.documentElement.scrollHeight)); y += 300) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(40);
    }
    await expect.poll(() => page.locator(".rv:not(.in)").count()).toBe(0);
  });
}

test("leaves everything visible with reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto("/");
  await page.waitForTimeout(500);
  expect(await page.locator(".rv").count()).toBe(0);
  await context.close();
});
