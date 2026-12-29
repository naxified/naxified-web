import { expect, test, type Page } from "@playwright/test";

// Moving about the site: back to where the visitor was, links to the page they are on, the keyboard after an in-page
// link, and the Services menu (faults the audit of 29 Dec found).

const at = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
async function settledAt(page: Page, y: number) {
  await expect.poll(() => at(page).then((now) => Math.abs(now - y)), { timeout: 8000 }).toBeLessThan(60);
}

test.describe("Going back", () => {
  for (const from of ["/about", "/reviews", "/services"]) {
    test(`returns to the same place on ${from}`, async ({ page }) => {
      await page.goto(from);
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => window.scrollTo(0, 3600));
      await page.waitForTimeout(700);
      const left = await at(page);
      expect(left).toBeGreaterThan(3000);
      await page.evaluate(() => document.querySelector<HTMLAnchorElement>('footer a[href="/partners"]')!.click());
      await expect(page).toHaveURL(/\/partners$/);
      await expect(page.locator(".pt-hero")).toBeVisible();
      await page.waitForTimeout(800);
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`${from}$`));
      await page.waitForTimeout(1500);
      await settledAt(page, left);
    });
  }
});

test("Home opened part way down its services shows the service of that place", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    const top = document.querySelector(".sv-pin-space")!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top - 859 + 800);
  });
  const selected = page.locator('#services [role="tab"][aria-selected="true"] .nm');
  await expect(selected).toHaveText("Brand Identity Design");
  await page.reload();
  await expect(selected).toHaveText("Brand Identity Design");
});

test.describe("Links to the page the visitor is on", () => {
  test("go back up to its top", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 3000));
    await page.waitForTimeout(500);
    await page.locator("header.g-nav a[href='/']").first().click();
    await settledAt(page, 0);
  });

  test("on Contact go to the form", async ({ page }) => {
    await page.goto("/contact");
    await page.evaluate(() => window.scrollTo(0, 2600));
    await page.waitForTimeout(500);
    await page
      .getByRole("banner")
      .getByRole("link", { name: /Start A Project/ })
      .click();
    await expect(page.locator("#form")).toBeInViewport();
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe("form");
  });
});

test.describe("In-page links", () => {
  test("take the keyboard along", async ({ page }) => {
    await page.goto("/partners");
    await page.locator('.pt-hero a[href="#apply"]').click();
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe("apply");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest("#apply")))).toBe(true);
  });

  test("skip to content moves past the header", async ({ page }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    await expect(page.locator("a.skip")).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest("header.g-nav")))).toBe(false);
  });

  test("no link on Home goes nowhere", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="#"]')).toHaveCount(0);
    // without an address yet, the mark stays and is not a link
    await expect(page.locator("a.n-plt.be")).toBeVisible();
    await expect(page.locator("a.n-plt.cl")).toHaveAttribute("href", "https://clutch.co/profile/naxified");
  });
});

test.describe("The Services menu", () => {
  test("stays on a service while the mouse goes across to its items", async ({ page }) => {
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.getByRole("navigation", { name: "Main" }).getByText("Services", { exact: true }).hover();
    const menu = page.locator("#g-mm");
    await expect(menu).toHaveAttribute("data-state", "open");
    await page.waitForTimeout(500);
    const row = (await menu.locator(".mm-it").nth(0).boundingBox())!;
    await page.mouse.move(row.x + 120, row.y + row.height / 2, { steps: 4 });
    await expect(menu.locator("li.on > .mm-it")).toHaveAttribute("href", "/services/brand-identity-design");
    const item = (await menu.locator("li.on .mm-sub a").nth(3).boundingBox())!;
    // about half a second across, over the rows below
    const from = { x: row.x + 120, y: row.y + row.height / 2 };
    const to = { x: item.x + 30, y: item.y + item.height / 2 };
    for (let i = 1; i <= 24; i++) {
      await page.mouse.move(from.x + ((to.x - from.x) * i) / 24, from.y + ((to.y - from.y) * i) / 24);
      await page.waitForTimeout(20);
    }
    await page.waitForTimeout(400);
    await expect(menu.locator("li.on > .mm-it")).toHaveAttribute("href", "/services/brand-identity-design");
  });

  test("shows a service on a finger's first tap and opens it on the second", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 1024 }, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.locator('header.g-nav button[aria-controls="g-mm"]').tap();
    const service = page.locator("#g-mm .mm-it").nth(3);
    await service.tap();
    await page.waitForTimeout(900);
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator("#g-mm li.on > .mm-it")).toHaveAttribute("href", (await service.getAttribute("href"))!);
    await service.tap();
    await expect(page).not.toHaveURL(/\/about$/);
    await context.close();
  });
});

test.describe("The phone menu on Home", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("keeps the page behind it out of reach", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.locator("header.g-nav button[aria-controls='m-nav']").click();
    await expect(page.locator("#m-nav")).toBeVisible();
    expect(await page.evaluate(() => document.querySelector("main")!.inert && document.querySelector("footer")!.inert)).toBe(true);
    await page.keyboard.press("Escape");
    await expect.poll(() => page.evaluate(() => document.querySelector("main")!.inert)).toBe(false);
  });
});

test.describe("The four decisions on Website Design", () => {
  test("say which one is open, and Next takes the keyboard and the page to the card it opens", async ({ page }) => {
    await page.setViewportSize({ width: 834, height: 1000 });
    await page.goto("/services/website-ui-ux-design");
    await page.waitForLoadState("networkidle");
    const heads = page.locator('.n-acc .hb[data-tt^="px:"]');
    await expect(heads.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(heads.nth(1)).toHaveAttribute("aria-expanded", "false");
    await page.locator('.n-acc .nx[data-tt="px:1"]').click();
    await expect(heads.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(heads.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(heads.nth(1)).toBeFocused();
    await expect.poll(() => heads.nth(1).evaluate((el) => Math.abs(el.getBoundingClientRect().top - 96))).toBeLessThan(40);
  });
});

test("About changes its layout when a tablet is turned, without a reload", async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 });
  await page.goto("/about");
  await page.waitForLoadState("networkidle");
  const story = page.locator(".xm-row").first().locator("xpath=ancestor::*[contains(@class,'live')][1]");
  await expect(story).toHaveCount(1);
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(story).toHaveCount(0);
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(story).toHaveCount(1);
});
