import { expect, test } from "@playwright/test";

// Partnership, "Your Brand On Everything": the client's view keeps its contents after a visit to Behind The Scenes.
test("shows the client's view whole again after Behind The Scenes", async ({ page }) => {
  await page.goto("/partners");
  const section = page.locator("section", { has: page.locator("h2", { hasText: "Your Brand On Everything" }) });
  const card = section.locator(".pt-sw");
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveClass(/\bin\b/, { timeout: 8000 });
  await section.getByRole("tab", { name: /Behind The Scenes/ }).click();
  await section.getByRole("tab", { name: /What Your Client Sees/ }).click();
  await expect(card).toHaveClass(/\bin\b/);
  const shot = card.locator(".pt-doc-img img");
  await expect.poll(() => shot.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 5000 }).toBe(1);
  await expect(card.locator(".pt-doc-f")).toBeVisible();
});
