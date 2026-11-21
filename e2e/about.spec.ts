import { expect, test, type Locator } from "@playwright/test";

// Sections above settle their height (content-visibility) once scrolled past, so scroll a block to the given
// place in the viewport until it stops moving.
async function settle(block: Locator, where: ScrollLogicalPosition = "center") {
  await expect(async () => {
    await block.evaluate((el, at) => el.scrollIntoView({ block: at, behavior: "instant" }), where);
    const before = (await block.boundingBox())!.y;
    await block.page().waitForTimeout(250);
    expect((await block.boundingBox())!.y).toBe(before);
  }).toPass();
}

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

  test("loads without a script error, keeping every section on the page", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.reload();
    await page.waitForTimeout(2000);
    expect(errors).toEqual([]);
    await expect(page.getByRole("list", { name: "Naxified team" }).getByRole("listitem")).toHaveCount(9);
  });

  test("lists the nine team members in order", async ({ page }) => {
    const members = page.getByRole("list", { name: "Naxified team" }).getByRole("listitem");
    await expect(members).toHaveCount(9);
    await expect(page.locator('.xt-tm .m[data-n="1"]')).toContainText("Habibullah Mahmud");
    await expect(page.locator(".xt-tm .no").filter({ hasText: "09" })).toHaveCount(9);
  });

  test("deals the team from a deck into its columns, one card at a time, as the page scrolls", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const grid = page.locator(".xt-r");
    await expect(grid).toHaveClass(/live/);
    await settle(grid, "start");
    const top = await grid.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const placed = () =>
      page.locator(".xt-r .m").evaluateAll((cards) => cards.filter((card) => card.style.transform.startsWith("translate(0px, 0px) scale(1)")).length);
    // the grid's top just past the middle of the screen: all nine still in the deck
    await page.evaluate((y) => window.scrollTo({ top: y - 500, behavior: "instant" }), top);
    await expect.poll(placed).toBe(0);
    // further down, the first cards have settled into their places
    await page.evaluate((y) => window.scrollTo({ top: y + 900, behavior: "instant" }), top);
    await expect.poll(placed).toBeGreaterThanOrEqual(3);
    await expect.poll(placed).toBeLessThan(9);
    // with the grid's bottom on screen, the whole team stands in it together
    const height = await grid.evaluate((el) => (el as HTMLElement).offsetHeight);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + height - 800);
    await expect.poll(placed).toBe(9);
  });

  test("lights the statement's words as it is read, and brings the mission words in", async ({ page }) => {
    const words = page.locator(".xa-rd .w");
    await expect(page.locator(".xa-rd")).toHaveClass(/live/);
    const total = await words.count();
    await page.locator(".xa-who").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
    await page.evaluate(() => window.scrollBy({ top: 200, behavior: "instant" }));
    await expect.poll(() => page.locator(".xa-rd .w.on").count()).toBeGreaterThan(0);
    await page.locator(".xa-who").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.evaluate(() => window.scrollBy({ top: 400, behavior: "instant" }));
    await expect.poll(() => page.locator(".xa-rd .w.on").count()).toBe(total);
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

  test("calls every country on the globe at once, naming them all as they answer", async ({ page }) => {
    const globe = page.locator(".xa-gb");
    await page.mouse.move(2, 2);
    await settle(globe);
    await expect(globe).toHaveClass(/tour/);
    await expect(globe.locator(".xa-gp")).toHaveCount(7);
    // the six countries answer together, the studio label always shows
    await expect(globe.locator(".xa-gp.on")).toHaveCount(6, { timeout: 8000 });
    await expect(globe.locator('[data-pin="studio"]')).not.toHaveClass(/\bon\b/);
  });

  test("holds the globe still under the pointer and turns it only by dragging", async ({ page }) => {
    const globe = page.locator(".xa-gb");
    // the sections above settle their height once scrolled past, so bring the globe into view until it stops moving
    await expect(async () => {
      await globe.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      const before = (await globe.boundingBox())!.y;
      await page.waitForTimeout(300);
      expect((await globe.boundingBox())!.y).toBe(before);
    }).toPass();
    const box = (await globe.boundingBox())!;
    const pinX = () => globe.locator('[data-pin="studio"]').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(300);
    const before = await pinX();
    await page.waitForTimeout(1500);
    expect(Math.abs((await pinX()) - before)).toBeLessThan(2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 150, box.y + box.height / 2, { steps: 8 });
    await page.mouse.up();
    expect(Math.abs((await pinX()) - before)).toBeGreaterThan(20);
    // and over the top too: a long drag down carries it past the pole
    const pinY = () => globe.locator('[data-pin="studio"]').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42);
    const high = await pinY();
    await page.mouse.move(box.x + box.width / 2, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height - 40, { steps: 12 });
    await page.mouse.up();
    expect(Math.abs((await pinY()) - high)).toBeGreaterThan(20);
  });

  test("brings the photo together inside the mark, then puts the vision in the mission's place", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const story = page.locator(".xm-sty");
    await expect(story).toHaveClass(/live/);
    const top = await story.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const assembled = () => story.evaluate((el) => Number(el.style.getPropertyValue("--a")));
    // pinned at its start: the pieces have come together, the mission is on show
    await page.evaluate((y) => window.scrollTo({ top: y + 400, behavior: "instant" }), top);
    await expect.poll(assembled).toBe(1);
    await expect(page.locator(".xm-row.m")).toHaveClass(/cur/);
    await expect(page.locator(".xm-row.v")).not.toHaveClass(/cur/);
    // further down: the vision takes its place
    await page.evaluate((y) => window.scrollTo({ top: y + 1500, behavior: "instant" }), top);
    await expect(page.locator(".xm-row.v")).toHaveClass(/cur/);
    await expect(page.locator(".xm-row.m")).not.toHaveClass(/cur/);
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
