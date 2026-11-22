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
