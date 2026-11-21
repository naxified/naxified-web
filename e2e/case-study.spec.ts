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

  test("plays the decisions on its own once the review is on screen", async ({ page }) => {
    await page.goto("/projects/gpa-llp");
    const section = page.locator(".gd");
    await expect(section).not.toHaveClass(/drawn/);
    await page.mouse.move(2, 2);
    await page.locator(".gd-st").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(section).toHaveClass(/drawn/);
    await expect(section).toHaveAttribute("data-on", "1", { timeout: 6000 });
    await expect(section).toHaveAttribute("data-on", "2", { timeout: 6000 });
    // the visitor's pointer takes over and the review waits
    await page.locator('.gd-i[data-k="3"]').hover();
    await expect(section).not.toHaveAttribute("data-on");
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
