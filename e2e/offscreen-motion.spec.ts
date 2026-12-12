import { expect, test } from "@playwright/test";

// Sections well off screen pause their animations (OffscreenMotion marks them data-still), so endless loops cost
// nothing while no one can see them; a phone reloads a page whose animated layers outgrow its memory.
test("pauses a section's motion off screen and resumes it on screen", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator(".hp > footer");
  await expect(footer).toHaveAttribute("data-still", "");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).not.toHaveAttribute("data-still");
});

test("looks through the service pages' wrapper to their sections", async ({ page }) => {
  await page.goto("/services/seo");
  // the wrapper that draws no box is never marked; the sections inside it are
  await expect(page.locator(".sv-tg")).not.toHaveAttribute("data-still");
  await expect(page.locator(".hp main [data-still]").first()).toBeAttached();
});
