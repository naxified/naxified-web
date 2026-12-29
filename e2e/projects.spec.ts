import { expect, test, type Page } from "@playwright/test";

// Opens a folder by its name and waits for the burst to hand over to its projects.
async function openFolder(page: Page, name: string) {
  await page
    .getByRole("list", { name: "Project folders" })
    .getByRole("button", { name: new RegExp(`^${name}`) })
    .click();
  await expect(page.getByRole("button", { name: "All Folders" })).toBeVisible();
}

test.describe("Projects", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projects");
  });

  test("shows the services banner and marks Projects current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Websites That Make Businesses");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
  });

  // nine folders since Pool Builders and Wellness joined (client), All Projects first
  test("shows nine folders, three to a row", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator(".pj-fd")).toHaveCount(9);
    // layout positions, not on-screen ones: the folders rise into place one after another
    const tops = await page.locator(".pj-fw").evaluateAll((els) => els.map((el) => (el as HTMLElement).offsetTop));
    expect(new Set(tops).size).toBe(3);
  });

  test("opens All Projects six at a time and turns the pages", async ({ page }) => {
    await openFolder(page, "All Projects");
    const shown = page.locator(".pj-it:not([hidden])");
    await expect(shown).toHaveCount(6);
    // the projects' order is PROJECTS in src/content/projects/projects.ts, e-commerce first
    await expect(shown.first()).toContainText("Morrow Coffee Roasters");
    await page.getByRole("button", { name: "Page 2" }).click();
    await expect(page.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await expect(shown).toHaveCount(6);
    await expect(shown.first()).toContainText("Cayman Exquisite");
    await page.getByRole("button", { name: "Next page" }).click();
    await expect(page.getByRole("button", { name: "Page 3" })).toHaveAttribute("aria-current", "page");
    await expect(shown).toHaveCount(6);
    // the last page holds what is left and has no next page
    const pages = page.getByRole("navigation", { name: "Project pages" }).getByRole("button", { name: /^Page \d+$/ });
    await pages.last().click();
    await expect(page.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(await shown.count()).toBeLessThanOrEqual(6);
    await page.getByRole("button", { name: "Previous page" }).click();
    await expect(pages.nth((await pages.count()) - 2)).toHaveAttribute("aria-current", "page");
  });

  test("opens a folder with only its projects and goes back to the folders", async ({ page }) => {
    await openFolder(page, "Healthcare");
    await expect(page.getByRole("button", { name: "All Folders" })).toBeFocused();
    await expect(page.locator(".pj-it:not([hidden])")).toHaveCount(3);
    await expect(page.locator(".pj-path")).toContainText("Healthcare");
    // one page only, so no page buttons
    await expect(page.getByRole("navigation", { name: "Project pages" })).toHaveCount(0);
    await page.getByRole("button", { name: "All Folders" }).click();
    await expect(page.locator(".pj-fd")).toHaveCount(9);
    await expect(page.getByRole("button", { name: /^Healthcare/ })).toBeFocused();
  });

  test("keeps the open folder and page in the address, and Back returns to them from a case study", async ({ page }) => {
    await openFolder(page, "Wellness");
    await expect(page).toHaveURL(/\?industry=wellness$/);
    await page.getByRole("button", { name: "Page 2" }).click();
    await expect(page).toHaveURL(/\?industry=wellness&page=2$/);
    const first = page.locator(".pj-it:not([hidden]) a").first();
    const name = await first.locator("h3").innerText();
    await page.waitForTimeout(700);
    await first.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const left = await page.evaluate(() => window.scrollY);
    await first.click();
    await expect(page).toHaveURL(/\/projects\/[a-z-]+$/);
    await page.waitForTimeout(800);
    await page.goBack();
    await expect(page).toHaveURL(/\?industry=wellness&page=2$/);
    await expect(page.locator(".pj-it:not([hidden]) h3").first()).toHaveText(name);
    await expect.poll(() => page.evaluate((y) => Math.abs(window.scrollY - y), left)).toBeLessThan(80);
    await page.goBack();
    await expect(page.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    await page.goBack();
    await expect(page.locator(".pj-fd")).toHaveCount(9);
    await expect(page).toHaveURL(/\/projects$/);
  });

  test("opens a folder from the footer every time", async ({ page }) => {
    const pools = page.getByRole("contentinfo").getByRole("link", { name: "Pool Builders" });
    await pools.click();
    await expect(page.locator(".pj-path")).toContainText("Pool Builders");
    await page.getByRole("button", { name: "All Folders" }).click();
    await expect(page.locator(".pj-fd")).toHaveCount(9);
    await pools.click();
    await expect(page.locator(".pj-path")).toContainText("Pool Builders");
    await expect(page.locator(".pj-x")).toBeInViewport();
  });

  test("links every case study in the page the server sends", async ({ request }) => {
    const html = await (await request.get("/projects")).text();
    const links = new Set(html.match(/href="\/projects\/[a-z-]+"/g));
    expect(links.size).toBeGreaterThanOrEqual(37);
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    await openFolder(page, "Pet Care");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
