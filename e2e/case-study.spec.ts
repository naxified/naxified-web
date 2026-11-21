import { expect, test } from "@playwright/test";

test.describe("Case study", () => {
  test("is reached from its project card and shows every section", async ({ page }) => {
    await page.goto("/projects");
    await page
      .getByRole("list", { name: "Project folders" })
      .getByRole("button", { name: /^All Projects/ })
      .click();
    await page
      .getByRole("link", { name: /GPA LLP/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/projects\/gpa-llp$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Making An Accounting Firm");
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Projects");
    for (const heading of ["Three Decisions", "Every Section,", "A Website That"]) {
      await expect(page.getByText(heading, { exact: false }).first()).toBeAttached();
    }
    // the artboard's placeholders for missing facts never reach the page
    await expect(page.getByText("[needs:")).toHaveCount(0);
  });

  test("picks out a decision's boxes on hover and by keyboard", async ({ page }) => {
    await page.goto("/projects/gpa-llp");
    const other = page.locator('.gd-b[data-k="1"] .gd-pn');
    const own = page.locator('.gd-b[data-k="3"] .gd-pn');
    const opacity = (pin: typeof own) => pin.evaluate((el) => Number(getComputedStyle(el).opacity));
    // the sections above settle their height (content-visibility) once scrolled past, so bring the decision
    // into view until it stops moving before resting the mouse on it
    const item = page.locator('.gd-i[data-k="3"]');
    await expect(async () => {
      await item.scrollIntoViewIfNeeded();
      const before = (await item.boundingBox())!.y;
      await page.waitForTimeout(300);
      expect((await item.boundingBox())!.y).toBe(before);
    }).toPass();
    await item.hover();
    await expect.poll(() => opacity(other)).toBeLessThan(0.5);
    // the boxes may still be drawing themselves in
    await expect.poll(() => opacity(own)).toBeGreaterThan(0.5);
    // the decisions are in the tab order, and focus lights them the same way
    await page.mouse.move(0, 0);
    await page.locator('.gd-i[data-k="2"]').focus();
    await page.keyboard.press("Tab");
    await expect(page.locator('.gd-i[data-k="3"]')).toBeFocused();
    await expect.poll(() => opacity(other)).toBeLessThan(0.5);
  });

  test("builds the first screen from a blank artboard, then plays the decisions on its own", async ({ page }) => {
    test.setTimeout(90000);
    await page.goto("/projects/gpa-llp");
    const section = page.locator(".gd");
    await page.mouse.move(2, 2);
    await page.locator(".gd-st").evaluate((el) => el.scrollIntoView({ block: "center" }));
    // a blank artboard, and the cursor at work on it
    await expect(page.locator(".gd-board")).toBeVisible();
    await expect(page.locator(".gd-cur")).toBeVisible();
    await expect(section).not.toHaveClass(/built/);
    // it adds the pieces one after another, saying what it adds
    // the photo is carried in as a file first, then everything else goes on top, from the top down
    await expect(page.locator(".gd-cur .chip")).toHaveText("hero-photo.jpg");
    await expect(page.locator(".gd-ly").first()).toHaveClass(/\bin\b/, { timeout: 5000 });
    await expect(page.locator(".gd-cur b")).toHaveText("Logo", { timeout: 15000 });
    await expect(page.locator(".gd-cur b")).toHaveText("Headline", { timeout: 15000 });
    const pieces = await page.locator(".gd-ly").count();
    await expect(page.locator(".gd-ly.in")).toHaveCount(pieces, { timeout: 30000 });
    await expect(section).toHaveClass(/built/);
    await expect(page.locator(".gd-b.in")).toHaveCount(await page.locator(".gd-b").count(), { timeout: 5000 });
    await expect(section).toHaveAttribute("data-on", "1", { timeout: 6000 });
    await expect(section).toHaveAttribute("data-on", "2", { timeout: 6000 });
    // the visitor's pointer takes over and the review waits
    await page.locator('.gd-i[data-k="3"]').hover();
    await expect(section).not.toHaveAttribute("data-on");
    await expect(section).toHaveClass(/hold/);
  });

  test("waits for the visitor to arrive at the section before it starts", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/gpa-llp");
    await page.mouse.move(2, 2);
    const screen = page.locator(".gd-sc");
    // only the window's top edge on screen: the artboard stays blank
    await screen.evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - window.innerHeight + 160, behavior: "instant" });
    });
    await page.waitForTimeout(1500);
    await expect(page.locator(".gd-ly.in")).toHaveCount(0);
    await expect(page.locator(".gd-cur b")).toHaveText("Naxified");
    // the window in view: the cursor gets to work
    await screen.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(page.locator(".gd-ly.in").first()).toBeAttached({ timeout: 5000 });
  });

  test("keeps building when the page scrolls under a resting mouse", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/gpa-llp");
    // the mouse rests mid-screen while the section scrolls up under it
    await page.mouse.move(720, 450);
    await page.locator(".gd-sc").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(2500);
    await expect(page.locator(".gd")).not.toHaveClass(/built/);
    await expect(page.locator(".gd")).not.toHaveClass(/hold/);
    expect(await page.locator(".gd-ly.in").count()).toBeGreaterThan(0);
  });

  test("pauses when the mouse moves over the screen and finishes for the decision cards", async ({ page }) => {
    await page.goto("/projects/gpa-llp");
    await page.mouse.move(2, 2);
    await page.locator(".gd-sc").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(page.locator(".gd-ly.in").first()).toBeAttached({ timeout: 5000 });
    await page.locator(".gd-sc").hover();
    await expect(page.locator(".gd")).toHaveClass(/hold/);
    await expect(page.locator(".gd")).not.toHaveClass(/built/);
    await page.locator('.gd-i[data-k="1"]').hover();
    await expect(page.locator(".gd")).toHaveClass(/built/);
    await expect(page.locator(".gd-ly:not(.in)")).toHaveCount(0);
  });

  test("shows every decision at once with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/projects/gpa-llp");
    await page.locator(".gd-st").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
    await expect(page.locator(".gd")).not.toHaveClass(/auto/);
    expect(
      await page
        .locator('.gd-b[data-k="2"] .gd-pn')
        .first()
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
    await context.close();
  });

  test("grows the showcase from small to the full column as the page scrolls", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/gpa-llp");
    const shot = page.locator(".cs-shot .p-wide");
    const width = () => shot.evaluate((el) => el.getBoundingClientRect().width);
    const small = await width();
    const top = await page.locator(".cs-grow").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + 250);
    await expect.poll(width).toBeGreaterThan(small * 1.4);
    // it stays under the header while it grows
    expect(await shot.evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(112);
  });

  test("answers 404 for a project without a case study", async ({ page }) => {
    const response = await page.goto("/projects/no-such-project");
    expect(response?.status()).toBe(404);
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/gpa-llp");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
