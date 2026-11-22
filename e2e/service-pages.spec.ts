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

  test("draws the brand on the design desk as the page scrolls, part by part", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const desk = page.locator(".k3-desk");
    await expect(desk).toHaveClass(/\blive\b/);
    const steps = desk.locator(".dk-steps > li");
    await expect(steps).toHaveCount(8);
    const { top, height } = await desk.evaluate((d) => ({ top: d.getBoundingClientRect().top + scrollY, height: d.getBoundingClientRect().height }));
    const travel = height - (page.viewportSize()?.height ?? 900);
    await page.evaluate((y) => window.scrollTo(0, y), top + 10);
    await expect(steps.nth(0)).toHaveClass(/\bcur\b/);
    await page.evaluate((y) => window.scrollTo(0, y), top + travel * 0.45);
    await expect(steps.nth(3)).toHaveClass(/\bcur\b/);
    await expect(steps.nth(0)).toHaveClass(/\bdone\b/);
    await page.evaluate((y) => window.scrollTo(0, y), top + travel);
    await expect(steps.nth(7)).toHaveClass(/\bcur\b/);
    await expect.poll(() => desk.evaluate((d) => d.style.getPropertyValue("--hl"))).toBe("1.0000");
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
