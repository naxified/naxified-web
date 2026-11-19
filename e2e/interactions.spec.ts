import { expect, test, type Page } from "@playwright/test";

// The scroll- and pointer-driven parts added with the new canvas and the client's requests.

const scrollTo = async (page: Page, y: number) => {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  // the components measure on the next animation frame
  await page.waitForTimeout(150);
};
const pageTop = (page: Page, selector: string) => page.evaluate((s) => document.querySelector(s)!.getBoundingClientRect().top + window.scrollY, selector);
// Sections below the fold render as they approach (content-visibility), which moves what follows them, so
// the offset is measured again once the page has scrolled near it.
const scrollPast = async (page: Page, selector: string, offset: number) => {
  for (let i = 0; i < 3; i++) await scrollTo(page, (await pageTop(page, selector)) + offset);
};

test.describe("Pinned sections", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("pins the About statement and moves the highlight through it", async ({ page }) => {
    await page.goto("/");
    const lit = page.locator("#about .n-w.on");
    await expect(lit).toHaveText("We're");
    await scrollPast(page, "#about", 400);
    await expect(lit).not.toHaveText("We're");
    const wrapTop = await page.locator("#about > .wrap").evaluate((el) => el.getBoundingClientRect().top);
    expect(wrapTop).toBe(180);
    await scrollPast(page, "#about", 900);
    await expect(lit).toHaveText("sale.");
  });

  test("holds the Selected Work stage and walks through the projects", async ({ page }) => {
    await page.goto("/");
    await scrollPast(page, ".nw-pin", 1400);
    const stageTop = await page.locator(".nw-stage").evaluate((el) => el.getBoundingClientRect().top);
    expect(stageTop).toBe(0);
    const p = Number(await page.locator(".nw-pin").evaluate((el) => el.style.getPropertyValue("--p")));
    expect(p).toBeGreaterThan(1);
    expect(p).toBeLessThan(3);
    await scrollPast(page, ".nw-pin", 3000);
    expect(Number(await page.locator(".nw-pin").evaluate((el) => el.style.getPropertyValue("--p")))).toBe(4);
  });
});
