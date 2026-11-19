import { expect, test } from "@playwright/test";

test.describe("Projects", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projects");
  });

  test("shows the services banner and marks Projects current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Websites That Make Businesses");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
  });

  test("shows six projects a page and turns the pages", async ({ page }) => {
    const shown = page.locator(".pj-it:not([hidden])");
    await expect(shown).toHaveCount(6);
    await expect(shown.first()).toContainText("GPA LLP");
    await page.getByRole("button", { name: "Page 2" }).click();
    await expect(page.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await expect(shown).toHaveCount(6);
    await expect(shown.first()).toContainText("Fluffy Puppy");
    await page.getByRole("button", { name: "Next page" }).click();
    await expect(shown).toHaveCount(6);
    await expect(page.getByRole("button", { name: "Next page" })).toBeDisabled();
    await page.getByRole("button", { name: "Previous page" }).click();
    await expect(page.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  });

  test("opens a folder on its first page and shows only its projects", async ({ page }) => {
    await page.getByRole("button", { name: "Page 3" }).click();
    const healthcare = page.getByRole("group", { name: "Project folders" }).getByRole("button", { name: /Healthcare/ });
    await healthcare.click();
    await expect(healthcare).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".pj-it:not([hidden])")).toHaveCount(3);
    await expect(page.locator(".pj-path")).toContainText("Healthcare");
    // one page only, so no page buttons
    await expect(page.getByRole("navigation", { name: "Project pages" })).toHaveCount(0);
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
