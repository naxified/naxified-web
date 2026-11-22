import { expect, test } from "@playwright/test";

const PAGES = [
  { slug: "website-ui-ux-design", h1: "Website UI/UX Design" },
  { slug: "brand-identity-design", h1: "Brand Identity Design" },
  { slug: "website-development", h1: "Website Development" },
  { slug: "seo", h1: "Search Engine" },
  { slug: "ecommerce-development", h1: "E-commerce Website" },
];

test.describe("Service pages", () => {
  for (const page of PAGES) {
    test(`${page.slug} shows its heading and does not scroll sideways on a phone`, async ({ page: tab }) => {
      await tab.goto(`/services/${page.slug}`);
      await expect(tab.getByRole("heading", { level: 1 })).toContainText(page.h1);
      // the artboard's own banner with the services overview's moving light, under Services in the breadcrumb,
      // with Services marked in the menu
      await expect(tab.locator(".n-sh .p-light")).toHaveCount(1);
      await expect(tab.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Services");
      await expect(tab.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "true");
      await tab.setViewportSize({ width: 390, height: 844 });
      expect(await tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    });
  }

  test("opens one question at a time, and lets the open one close", async ({ page }) => {
    await page.goto("/services/seo");
    const questions = page.locator(".n-fq button[data-tt]");
    const first = questions.nth(0);
    const second = questions.nth(1);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator('[data-to="sq:1"]')).not.toHaveAttribute("data-off");
    await expect(page.locator('[data-to="sq:0"]')).toHaveAttribute("data-off");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "false");
  });

  test("lights the brand signs grid under the pointer", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const grid = page.locator(".k3-sg");
    await grid.scrollIntoViewIfNeeded();
    const cell = grid.locator("li").nth(4);
    await cell.hover();
    await expect(grid).toHaveClass(/\blit\b/);
    await expect.poll(() => cell.evaluate((li) => li.style.getPropertyValue("--n"))).toBe("1.000");
    await page.mouse.move(5, 5);
    await expect(grid).not.toHaveClass(/\blit\b/);
  });

  test("draws the brand on the design desk on its own, part by part", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const desk = page.locator(".k3-desk");
    await expect(desk).toHaveClass(/\blive\b/);
    const steps = desk.locator(".dk-steps > li");
    await expect(steps).toHaveCount(8);
    await expect(steps.nth(0)).toHaveClass(/\bcur\b/);
    // it waits until it is on screen, then moves on by itself
    await page.waitForTimeout(1500);
    await expect(steps.nth(0)).toHaveClass(/\bcur\b/);
    await desk.locator(".dk-mat").scrollIntoViewIfNeeded();
    await expect(steps.nth(1)).toHaveClass(/\bcur\b/, { timeout: 8000 });
    await expect(steps.nth(0)).toHaveClass(/\bdone\b/);
  });

  test("shows the finished brand sheet and every part without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/brand-identity-design");
    const desk = page.locator(".k3-desk");
    await expect(desk).not.toHaveClass(/\blive\b/);
    for (const title of ["Brand Strategy", "Logo Suite", "Launch Files"]) {
      await expect(desk.getByRole("heading", { level: 3, name: title })).toBeVisible();
    }
    await context.close();
  });

  test("gathers the related services into place as they scroll in", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const cards = page.locator(".n-rel > *");
    await expect(page.locator(".n-rel")).toHaveClass(/\bsa-live\b/);
    const first = () => cards.first().evaluate((card) => Number(card.style.getPropertyValue("--g")));
    expect(await first()).toBe(0);
    await page.locator(".n-rel").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 300));
    await expect.poll(first).toBe(1);
  });

  test("does not scroll sideways on a phone while the cards gather", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services/brand-identity-design");
    for (const grid of [".k3-us", ".k3-hw", ".n-rel"]) {
      const top = await page.locator(grid).evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
      await page.evaluate((y) => window.scrollTo(0, y - 700), top);
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    }
  });

  test("switches the platform panel on the development page", async ({ page }) => {
    await page.goto("/services/website-development");
    const tab = page.locator('[data-tt="pv:2"]').first();
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('[data-to="pv:2"]')).not.toHaveAttribute("data-off");
    await expect(page.locator('[data-to="pv:0"]')).toHaveAttribute("data-off");
  });

  test("answers 404 for a service page that is not built yet", async ({ page }) => {
    const response = await page.goto("/services/no-such-service");
    expect(response?.status()).toBe(404);
  });
});
