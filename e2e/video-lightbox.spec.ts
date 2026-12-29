import { expect, test } from "@playwright/test";

// Video reviews play inside the site, inside their own card: a link to a Vimeo video turns its poster into the
// video's player, in place.
test.describe("Video reviews", () => {
  test.beforeEach(async ({ page }) => {
    // the player itself is Vimeo's; the test only needs to see that the site asks for it
    await page.route("https://player.vimeo.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html><title>player</title>" }));
  });

  test("plays a camera review inside its own card and stops it again", async ({ page }) => {
    await page.goto("/reviews");
    const card = page.locator('.rx-vc[href^="https://vimeo.com/"]').first();
    await card.scrollIntoViewIfNeeded();
    const id = (await card.getAttribute("href"))!.split("/").pop();
    await card.click();
    const player = card.locator("iframe");
    await expect(player).toHaveAttribute("src", new RegExp(`^https://player\\.vimeo\\.com/video/${id}\\?autoplay=1`));
    await expect(page).toHaveURL(/\/reviews$/);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    // the player fills the frame the poster showed in
    const poster = (await card.locator("img").first().locator("xpath=..").boundingBox())!;
    const frame = (await player.boundingBox())!;
    expect(Math.abs(frame.width - poster.width)).toBeLessThan(2);
    expect(Math.abs(frame.height - poster.height)).toBeLessThan(2);
    await card.getByRole("button", { name: "Stop the video" }).click();
    await expect(card.locator("iframe")).toHaveCount(0);
    await expect(page).toHaveURL(/\/reviews$/);
  });

  test("holds the Home row still while a review plays, and Escape stops it", async ({ page }) => {
    test.setTimeout(45_000);
    await page.goto("/");
    const row = page.locator(".vf-trk");
    await row.scrollIntoViewIfNeeded();
    const card = row.locator("article").nth(Number((await row.getAttribute("class"))!.match(/p(\d)/)![1]));
    await card.locator("a.vd").click();
    await expect(card.locator("iframe")).toHaveCount(1);
    const place = await row.getAttribute("class");
    // off the row, so the mouse resting on it is not what holds it
    await page.mouse.move(5, 5);
    await page.waitForTimeout(8000);
    expect(await row.getAttribute("class")).toBe(place);
    await expect(card.locator("iframe")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(card.locator("iframe")).toHaveCount(0);
    await expect(card.locator("a.vd")).toBeFocused();
  });

  test("plays one video at a time", async ({ page }) => {
    await page.goto("/reviews");
    const cards = page.locator('.rx-vc[href^="https://vimeo.com/"]');
    await cards.nth(0).scrollIntoViewIfNeeded();
    await cards.nth(0).click();
    await expect(cards.nth(0).locator("iframe")).toHaveCount(1);
    await cards.nth(1).scrollIntoViewIfNeeded();
    await cards.nth(1).click();
    await expect(cards.nth(1).locator("iframe")).toHaveCount(1);
    await expect(page.locator(".rx-vc iframe")).toHaveCount(1);
  });

  test("plays the banner's video reviews in place", async ({ page }) => {
    await page.goto("/reviews");
    const reel = page.locator(".rx-reel.r2");
    await reel.click();
    await expect(reel.locator("iframe")).toHaveCount(1);
  });
});
