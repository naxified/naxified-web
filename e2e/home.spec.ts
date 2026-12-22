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
    // a hover that lands before the header has hydrated opens nothing, so point at the link again until it opens
    await expect(async () => {
      await page.mouse.move(700, 800);
      await link.hover();
      await expect(page.locator("#g-mm")).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    // the pointer can move down into the menu without it closing
    await page.locator("#g-mm").hover();
    await expect(page.locator("#g-mm")).toBeVisible();
    await page.mouse.move(700, 800);
    await expect(page.locator("#g-mm")).toHaveCount(0);
    await link.click();
    await expect(page).toHaveURL(/\/services$/);
  });

  test("lists the six services and shows what the one under the pointer includes", async ({ page }) => {
    const menu = page.locator("#g-mm");
    // a hover that lands before the header has hydrated opens nothing, so point at the link again until it opens
    await expect(async () => {
      await page.mouse.move(700, 800);
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services", exact: true }).hover();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await expect(menu.locator(".mm-it")).toHaveCount(6);
    // a box of its own 16px under the bar, as wide as the content column
    await expect.poll(async () => Math.round((await menu.boundingBox())!.y)).toBe(96);
    expect((await menu.boundingBox())!.width).toBe(1280);
    // it opens on the first service
    await expect(menu.getByRole("list", { name: "Brand Identity Design includes" }).getByRole("link")).toHaveCount(8);
    const services = menu.locator(".mm-it");
    for (let i = 0; i < 6; i++) {
      await services.nth(i).hover();
      await expect(menu.locator(".mm-list > li").nth(i)).toHaveClass("on");
      await expect(menu.locator(".mm-sub:visible")).toHaveCount(1);
      await expect(menu.locator(".mm-sub:visible a")).toHaveCount(8);
    }
    await expect(menu.getByRole("link", { name: "Speed To Lead" })).toHaveAttribute("href", "/services/ai-automation#workflows");
  });

  test("opens the platform picked in the Services menu", async ({ page }) => {
    const menu = page.locator("#g-mm");
    await expect(async () => {
      await page.getByRole("button", { name: "Show the services menu" }).click();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await menu.locator(".mm-it", { hasText: "Website Development" }).hover();
    await menu.getByRole("link", { name: "Shopify" }).click();
    await expect(page).toHaveURL(/\/services\/website-development#platform-shopify$/);
    await expect(page.locator('.pv-run button[data-tt="pv:3"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".pv-run").getByRole("heading", { name: "Shopify" })).toBeInViewport();
  });

  test("links every item of the Services menu to a part of its page", async ({ page, request }) => {
    const menu = page.locator("#g-mm");
    await expect(async () => {
      await page.getByRole("button", { name: "Show the services menu" }).click();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    const hrefs = await menu.locator(".mm-sub a").evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
    expect(hrefs).toHaveLength(48);
    const pages = new Map<string, string>();
    for (const href of hrefs) {
      const [path = "", id = ""] = href.split("#");
      if (!pages.has(path)) pages.set(path, await (await request.get(path)).text());
      expect(pages.get(path), href).toContain(` id="${id}"`);
    }
  });

  test("plays the glass object of the service being shown", async ({ page }) => {
    await page.goto("/");
    const menu = page.locator("#g-mm");
    await expect(async () => {
      await page.mouse.move(700, 800);
      await page.locator("header .dd").hover();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    const playing = (index: number) =>
      menu
        .locator(".mm-ob video")
        .evaluateAll((films, at) => films.length === 6 && films.every((film, i) => (film as HTMLVideoElement).paused === (i !== at)), index);
    await expect.poll(() => playing(0)).toBe(true);
    await menu.locator(".mm-it").nth(4).hover();
    await expect(menu.locator(".mm-ob").nth(4)).toHaveClass("mm-ob on");
    await expect.poll(() => playing(4)).toBe(true);
  });

  test("keeps the glass objects still with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const menu = page.locator("#g-mm");
    await expect(async () => {
      await page.mouse.move(700, 800);
      await page.locator("header .dd").hover();
      await expect(menu).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await expect(menu.locator(".mm-ob img")).toHaveCount(6);
    await expect(menu.locator(".mm-ob video")).toHaveCount(0);
  });

  test("moves through the Services menu and hands focus back on Escape", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Show the services menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const menu = page.locator("#g-mm");
    await expect(menu).toBeVisible();
    // Tab goes from the arrow button into the menu, with a visible focus ring
    await page.keyboard.press("Tab");
    const brand = menu.getByRole("link", { name: "Brand Identity Design", exact: true });
    await expect(brand).toBeFocused();
    await expect(brand).toHaveCSS("outline-style", "solid");
    // what it includes comes next; the arrow keys step to the next service, which opens
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "Brand Strategy" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("ArrowDown");
    await expect(menu.getByRole("link", { name: "Website UI/UX Design", exact: true })).toBeFocused();
    await expect(menu.getByRole("link", { name: "Wireframes" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "View All Services" })).toHaveAttribute("href", "/services");
    await expect(menu.getByRole("link", { name: /Book A Free Call/ })).toHaveAttribute("href", /cal\.com/);
    // Escape closes it and hands focus back to the arrow button
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("keeps the Services menu in the Tab order", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Show the services menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const menu = page.locator("#g-mm");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(toggle).toBeFocused();
    await expect(menu).toBeVisible();
    // Tab past the menu's last link closes it and moves on to Projects
    await menu.getByRole("link", { name: /Book A Free Call/ }).focus();
    await page.keyboard.press("Tab");
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" })).toBeFocused();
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
