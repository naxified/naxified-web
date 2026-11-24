import { expect, test, type Page } from "@playwright/test";

// AI Automation, "One Journey, Automated From End To End.": the example lead's journey round the loop.
const STAGES = ["Capture", "Reply", "Follow Up", "Book", "Close", "Review And Return"];

// Scrolls to `share` of the way through the pinned stretch.
async function scrollThrough(page: Page, share: number) {
  const y = await page.locator(".aj-run").evaluate((run, share) => {
    const pin = run.firstElementChild as HTMLElement;
    const box = run.getBoundingClientRect();
    return window.scrollY + box.top - parseFloat(getComputedStyle(pin).top) + share * (box.height - pin.offsetHeight);
  }, share);
  await page.evaluate((y) => window.scrollTo(0, y), y);
}

const current = (page: Page) => page.locator('.aj-nav button[aria-current="step"]').getAttribute("data-s");
const done = (page: Page) => page.locator(".aj-nav button[data-done]").count();

test.describe("AI Automation journey", () => {
  test("carries the lead round the loop as the page scrolls", async ({ page }) => {
    await page.goto("/services/ai-automation");
    const run = page.locator(".aj-run");
    await expect(run).toHaveClass(/\blive\b/);
    await expect(page.locator(".aj-nav button")).toHaveCount(6);
    // before she sets off: her form on its way in, the first stage open, nothing run
    await scrollThrough(page, 0);
    await expect(run).toHaveClass(/\bfresh\b/);
    await expect.poll(() => current(page)).toBe("0");
    expect(await done(page)).toBe(0);
    await expect(page.locator(".aj-feed li.in")).toHaveCount(0);

    // half way through the third stage: what starts it has fired, its workflow has run, two stages are done
    await scrollThrough(page, 0.04 + (0.8 / 6) * 2.6);
    await expect.poll(() => current(page)).toBe("2");
    await expect.poll(() => done(page)).toBe(2);
    const open = page.locator(".aj-st > li.on");
    await expect(open.locator("h3")).toHaveText("Follow Up");
    await expect(open).toBeVisible();
    await expect(open).toHaveClass(/\bfired\b/);
    await expect(open.locator(".wo li.lit")).toHaveCount(1);
    await expect(page.locator(".aj-feed li.in")).toHaveCount(2);
    // the card stays pinned on screen while she travels
    const pinTop = await page.locator(".aj-run .aj").evaluate((el) => el.getBoundingClientRect().top);
    expect(pinTop).toBeGreaterThan(0);
    expect(pinTop).toBeLessThan(300);
    const middle = await page.locator(".aj-tok").evaluate((el) => el.getBoundingClientRect().left);

    // the end: every stage done and she is back where she came in, booked again
    await scrollThrough(page, 1);
    await expect(run).toHaveClass(/\bhome\b/);
    await expect.poll(() => done(page)).toBe(6);
    await expect(page.locator(".aj-tok .st em.on")).toHaveText("Booked again");
    await expect(page.locator(".aj-feed li.in").first()).toBeVisible();
    await expect(page.locator(".aj-feed li.rt")).toHaveClass(/\bin\b/);
    const home = await page.locator(".aj-tok").evaluate((el) => el.getBoundingClientRect().left);
    expect(home).toBeLessThan(middle);
  });

  test("jumps to a stage from its station", async ({ page }) => {
    await page.goto("/services/ai-automation");
    const run = page.locator(".aj-run");
    await expect(run).toHaveClass(/\blive\b/);
    await scrollThrough(page, 0);
    await page.getByRole("button", { name: "04 Book" }).click();
    await expect(page.getByRole("button", { name: "04 Book" })).toHaveAttribute("aria-current", "step");
    await expect(page.locator(".aj-st > li.on h3")).toHaveText("Book");
    await expect(page.locator("#aj-stage-04")).toHaveClass(/\bdone\b/);
    await expect.poll(() => done(page)).toBe(4);
    await page.getByRole("button", { name: "02 Reply" }).click();
    await expect(page.getByRole("button", { name: "02 Reply" })).toHaveAttribute("aria-current", "step");
    await expect(page.locator(".aj-st > li.on h3")).toHaveText("Reply");
    await expect(page.locator("#aj-stage-02 .wo li.lit")).toHaveCount(2);
    await expect.poll(() => done(page)).toBe(2);
  });

  test("stands the six stages complete without motion, every workflow shown", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/ai-automation");
    const run = page.locator(".aj-run");
    await run.scrollIntoViewIfNeeded();
    await expect(run).not.toHaveClass(/\blive\b/);
    await expect(page.locator(".aj-nav")).toBeHidden();
    await expect(page.locator(".aj-feed")).toBeHidden();
    const stages = page.locator(".aj-st > li");
    await expect(stages.locator("h3")).toHaveText(STAGES);
    for (const part of [".aj-src li", ".aj-st > li", ".aj-st .gl", ".aj-st .wh", ".aj-st .wo li", ".aj-st .sn", ".aj-lp"]) {
      for (const el of await page.locator(part).all()) await expect(el).toBeVisible();
    }
    await expect(page.locator(".aj-st .wo li")).toHaveCount(8);
    await expect(page.locator(".aj-src li")).toHaveCount(6);
    // one under another, as a timeline
    const tops = await stages.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    tops.slice(1).forEach((top, k) => expect(top).toBeGreaterThan(tops[k]!));
    await context.close();
  });

  test("stands as a timeline on a phone, with nothing scrolling sideways", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services/ai-automation");
    const run = page.locator(".aj-run");
    await run.scrollIntoViewIfNeeded();
    await expect(run).not.toHaveClass(/\blive\b/);
    await expect(page.locator(".aj-st > li h3")).toHaveText(STAGES);
    for (const el of await page.locator(".aj-st .wo li").all()) await expect(el).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
