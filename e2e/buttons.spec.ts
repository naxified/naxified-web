import { expect, test } from "@playwright/test";

// Buttons fill from the bottom on hover (asked by the client, after muselinka.com): the fill rises under the label,
// the label takes the fill's contrasting colour and the round icon fills too. The main (gradient) pills keep their
// white label over the black fill and turn their arrow white instead (client, 14 and 17 Dec).
test.describe("Button hover", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("raises the fill and turns the arrow on hover, and drops it on leave", async ({ page }) => {
    await page.goto("/");
    const button = page.locator(".g-hero .acts .btn-forest").first();
    const fill = () => button.evaluate((el) => getComputedStyle(el, "::after").transform);
    const ink = () => button.evaluate((el) => getComputedStyle(el).color);
    const arrow = () => button.locator(".ic").evaluate((el) => getComputedStyle(el).color);
    const restInk = await ink();
    const restArrow = await arrow();
    expect(await fill()).not.toBe("matrix(1, 0, 0, 1, 0, 0)");
    // the hero's buttons rise into place as the page opens (ScrollReveal); hover once they have landed
    await expect.poll(() => button.evaluate((el) => getComputedStyle(el).translate)).toBe("none");
    await button.hover();
    await expect.poll(fill).toBe("matrix(1, 0, 0, 1, 0, 0)");
    await expect.poll(arrow).not.toBe(restArrow);
    expect(await ink()).toBe(restInk);
    await expect.poll(() => button.locator(".ic").evaluate((el) => getComputedStyle(el, "::after").transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
    await page.mouse.move(5, 890);
    await expect.poll(fill).not.toBe("matrix(1, 0, 0, 1, 0, 0)");
    await expect.poll(arrow).toBe(restArrow);
  });

  test("plays the same on keyboard focus", async ({ page }) => {
    await page.goto("/");
    const button = page.locator(".g-hero .acts .btn-white").first();
    await button.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect.poll(() => button.evaluate((el) => getComputedStyle(el, "::after").transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
  });
});
