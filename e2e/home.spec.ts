import { expect, test } from "@playwright/test";

test.describe("Home", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders the hero and every section in order", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("We Design, Develop And");
    const ids = await page.locator("main > section[id], main > div > section[id]").evaluateAll((els) => els.map((el) => el.id));
    expect(ids).toEqual(["about", "services", "video-reviews", "recent-work", "process", "reviews", "work", "faq", "start"]);
  });

  test("opens the Services menu and closes it with Escape", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Show the services menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#g-mm")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#g-mm")).toHaveCount(0);
  });

  test("opens the Services menu on hover and goes to the services page on click", async ({ page }) => {
    const link = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services", exact: true });
    await link.hover();
    await expect(page.locator("#g-mm")).toBeVisible();
    // the pointer can move down into the menu without it closing
    await page.locator("#g-mm").hover();
    await expect(page.locator("#g-mm")).toBeVisible();
    await page.mouse.move(700, 800);
    await expect(page.locator("#g-mm")).toHaveCount(0);
    await link.click();
    await expect(page).toHaveURL(/\/services$/);
  });

  test("switches service tabs by click and arrow key", async ({ page }) => {
    const tabs = page.getByRole("tablist", { name: "Services" }).getByRole("tab");
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await tabs.nth(2).click();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowDown");
    await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(3)).toBeFocused();
  });

  test("keeps one FAQ answer open at a time", async ({ page }) => {
    const first = page.getByRole("button", { name: "How much does a project cost?" });
    const second = page.getByRole("button", { name: "How long does a project take?" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "false");
  });

  test("moves the video review carousel and wraps around", async ({ page }) => {
    const track = page.locator(".vf-trk");
    await expect(track).toHaveClass(/\bp0\b/);
    await page.getByRole("button", { name: "Next video review" }).click();
    await expect(track).toHaveClass(/\bp1\b/);
    await page.getByRole("button", { name: "Previous video review" }).click();
    await page.getByRole("button", { name: "Previous video review" }).click();
    await expect(track).toHaveClass(/\bp6\b/);
  });

  test("turns the header into the sticky pill after scrolling", async ({ page }) => {
    const header = page.locator("header.g-nav");
    await expect(header).not.toHaveClass(/stuck/);
    await page.mouse.wheel(0, 1200);
    await expect(header).toHaveClass(/stuck/);
  });

  test("ships title, canonical and structured data", async ({ page }) => {
    await expect(page).toHaveTitle(/Naxified/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\/[^/]+\/?$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    const types = graph["@graph"].map((thing: { "@type": string }) => thing["@type"]);
    expect(types).toEqual(["ProfessionalService", "WebSite", "FAQPage"]);
  });

  test("gives every content image an alt attribute", async ({ page }) => {
    const missing = await page.locator("img:not([alt])").count();
    expect(missing).toBe(0);
  });
});
