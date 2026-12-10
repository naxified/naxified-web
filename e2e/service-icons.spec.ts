import { expect, test } from "@playwright/test";

// The SEO & AEO page's search example once used a bare ".sm" rule, which every small icon tile on the service pages
// (".n-ic.sm") picked up too: a 16px padding pushed Brand Identity's approval ticks off their circles.
test("centres the tick in Brand Identity's approval badges", async ({ page }) => {
  await page.goto("/services/brand-identity-design");
  const badge = page.locator(".k3-hw .tx em .n-ic").first();
  await badge.scrollIntoViewIfNeeded();
  const offset = await badge.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const tick = el.querySelector("svg")!.getBoundingClientRect();
    return Math.abs(box.x + box.width / 2 - (tick.x + tick.width / 2)) + Math.abs(box.y + box.height / 2 - (tick.y + tick.height / 2));
  });
  expect(offset).toBeLessThan(1);
});
