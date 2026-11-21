import { expect, test } from "@playwright/test";

test.describe("About", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/about");
  });

  test("shows the banner, marks About current and lists every section", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("The Digital Partner Behind");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About Us" })).toHaveAttribute("aria-current", "page");
    for (const id of ["about", "mission", "team", "services", "clients", "reviews", "start"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    // the banner has no buttons or review proof (asked by the client)
    await expect(page.locator(".p-hero .p-acts")).toHaveCount(0);
  });

  test("lists the nine team members in order", async ({ page }) => {
    const members = page.getByRole("list", { name: "Naxified team" }).getByRole("listitem");
    await expect(members).toHaveCount(9);
    await expect(members.first()).toContainText("Habibullah Mahmud");
    await expect(page.locator(".xt-tm .no").filter({ hasText: "09" })).toHaveCount(9);
  });

  test("brings the team cards and the mission words in as they scroll into view", async ({ page }) => {
    const card = page.locator(".xt-tm .m").last();
    await expect(page.locator("#team")).toHaveClass(/js/);
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveClass(/\bin\b/);
    const row = page.locator("#mission .xm-row").first();
    await row.scrollIntoViewIfNeeded();
    await expect(row).toHaveClass(/\bin\b/);
  });

  test("counts the four numbers up in the banner and lands on the real figures", async ({ page }) => {
    const stats = page.locator(".ab-st");
    await expect(stats.locator("dt")).toHaveText(["The year we started", "Countries with Naxified clients", "Five-star client reviews", "Projects delivered"]);
    // the real figures are in the page for screen readers and search engines from the start
    await expect(stats.locator(".sr-only")).toHaveText(["2020", "6", "130+", "250+"]);
    // the counting digits land on them
    await expect(stats.locator("dd > span[aria-hidden]")).toHaveText(["2020", "6", "130", "250"], { timeout: 5000 });
  });

  test("turns the globe to a country pointed at in the list and lights its label", async ({ page }) => {
    const globe = page.locator(".xa-gb");
    await globe.scrollIntoViewIfNeeded();
    await expect(globe.locator("canvas")).toBeVisible();
    await expect(globe.locator(".xa-gp")).toHaveCount(7);
    await page.locator('[data-country="au"]').hover();
    await expect(globe.locator('[data-pin="au"]')).toHaveClass(/\bon\b/);
    // turned to the front: the label is shown
    await expect.poll(() => globe.locator('[data-pin="au"]').evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.9);
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
