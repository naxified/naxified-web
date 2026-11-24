import { expect, test } from "@playwright/test";

// Video reviews play inside the site: a link to a Vimeo video opens its player in a dialog over the page.
test.describe("Video reviews", () => {
  test.beforeEach(async ({ page }) => {
    // the player itself is Vimeo's; the test only needs to see that the site asks for it
    await page.route("https://player.vimeo.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html><title>player</title>" }));
  });

  test("opens a camera review in a player on the page and closes it again", async ({ page }) => {
    await page.goto("/reviews");
    const link = page.locator('.rx-vc[href^="https://vimeo.com/"]').first();
    await link.scrollIntoViewIfNeeded();
    const href = (await link.getAttribute("href"))!;
    await link.click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("iframe")).toHaveAttribute("src", new RegExp(`^https://player\\.vimeo\\.com/video/${href.split("/").pop()}\\?autoplay=1`));
    await expect(page).toHaveURL(/\/reviews$/);
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(page.locator("dialog iframe")).toHaveCount(0);
  });

  test("closes from its button and from the backdrop", async ({ page }) => {
    await page.goto("/reviews");
    const link = page.locator('.rx-vc[href^="https://vimeo.com/"]').first();
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await page.getByRole("button", { name: "Close the video" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await link.click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.mouse.click(8, 8);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });
});
