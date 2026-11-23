import { expect, test, type Locator, type Page } from "@playwright/test";

// Playwright scrolls a link into view and clicks it in the same instant, before the smooth scroll (Lenis) has
// heard about that scroll, so it would aim from the old position. A person always scrolls first: so does this.
async function clickAfterScrolling(page: Page, link: Locator) {
  await link.scrollIntoViewIfNeeded();
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  await link.click();
}

const PAGES = [
  { path: "/privacy-policy", name: "Privacy Policy", heading: "How We Handle", section: "Your Rights", id: "your-rights", other: "Terms Of Use" },
  { path: "/terms-of-use", name: "Terms Of Use", heading: "The Rules For", section: "Our Liability", id: "liability", other: "Privacy Policy" },
];

for (const legal of PAGES) {
  test.describe(legal.name, () => {
    test("shows the banner, the date and every numbered section", async ({ page }) => {
      await page.goto(legal.path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(legal.heading);
      await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText(legal.name);
      await expect(page.locator(".lg-meta time")).toHaveAttribute("datetime", "2026-11-23");
      const contents = page.getByRole("navigation", { name: "On this page" });
      const sections = page.locator(".lg-sec");
      await expect(contents.getByRole("listitem")).toHaveCount(await sections.count());
      await expect(page.getByRole("heading", { level: 2, name: legal.section, exact: true })).toBeAttached();
      // the other legal page, from the end of the document
      await expect(page.locator(".lg-next")).toHaveAttribute("href", PAGES.find((p) => p.name === legal.other)?.path ?? "");
    });

    test("jumps to a section from the contents and marks it as read", async ({ page }) => {
      await page.goto(legal.path);
      const contents = page.getByRole("navigation", { name: "On this page" });
      const link = contents.locator(`a[href="#${legal.id}"]`);
      await clickAfterScrolling(page, link);
      await expect(page.locator(`#${legal.id}`)).toBeInViewport();
      await expect(link).toHaveAttribute("aria-current", "location");
    });

    test("is linked from the footer", async ({ page }) => {
      await page.goto("/");
      await page.locator("footer").getByRole("link", { name: legal.name }).click();
      await expect(page).toHaveURL(legal.path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(legal.heading);
    });
  });

  test.describe(`${legal.name} on a phone`, () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

    test("has no horizontal scroll", async ({ page }) => {
      await page.goto(legal.path);
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(390);
    });

    test("folds the contents into an On This Page menu", async ({ page }) => {
      await page.goto(legal.path);
      const toggle = page.getByRole("button", { name: /On This Page/ });
      const link = page.getByRole("navigation", { name: "On this page" }).locator(`a[href="#${legal.id}"]`);
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(link).toBeHidden();
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      await expect(link).toBeVisible();
      // picking a section closes the menu and lands on it
      await clickAfterScrolling(page, link);
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(page.locator(`#${legal.id}`)).toBeInViewport();
      // Escape closes it too, and hands focus back to the button
      await toggle.click();
      await expect(link).toBeVisible();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(toggle).toBeFocused();
    });
  });
}

test("the forms link the privacy policy", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("#form").getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy-policy");
});
