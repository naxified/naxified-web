import { expect, test, type Page } from "@playwright/test";

// AI Automation, "Most Leads Are Not Lost, They Are Left Waiting.": the lead board.
const WITHOUT = [
  "The call goes to voicemail after hours, and the caller tries the next business.",
  "The inquiry waits in the inbox until someone has time.",
  "The quote goes out, and nobody follows up.",
  "The call is forgotten, and they never show up.",
  "A happy customer is never asked for a review.",
  "Past customers never hear from you again.",
];
const WITH = [
  "They get a text back right away, with a link to book.",
  "An instant reply, and the lead saved to your CRM.",
  "Polite follow-ups by text and email until they answer.",
  "Reminders before the call, and a link to rebook if they miss it.",
  "A review request goes out after every job.",
  "Check-ins and offers that bring them back.",
];

async function openBoard(page: Page) {
  await page.goto("/services/ai-automation");
  const leaks = page.locator(".leaks");
  await expect(leaks).toHaveClass(/\blive\b/);
  await page.locator(".lk-board").scrollIntoViewIfNeeded();
  await expect(leaks).toHaveClass(/\brun\b/);
  return leaks;
}

test.describe("AI Automation lead board", () => {
  test("plays the week on its own: the leads wait and are lost, then the line answers every one", async ({ page }) => {
    test.setTimeout(60_000);
    const leaks = await openBoard(page);
    const rows = leaks.locator(".lk-row");
    await expect(rows).toHaveCount(6);
    // without automation: the clocks run and every lead is lost, none answered
    await expect(rows.last()).toHaveClass(/\blost\b/, { timeout: 15_000 });
    await expect(leaks.locator("[data-count]")).toHaveText("0");
    await expect(leaks.locator("[data-gone]")).toHaveText("6");
    await expect(rows.first().locator("[data-wait]")).toHaveText("13h 18m");
    await expect(page.getByRole("button", { name: "Without automation" })).toHaveAttribute("aria-pressed", "true");
    // then the line sweeps down and answers them one by one
    await expect(leaks.locator("[data-count]")).toHaveText("1", { timeout: 12_000 });
    await expect(rows.first()).toHaveClass(/\bgot\b/);
    await expect(leaks.locator("[data-count]")).toHaveText("6", { timeout: 15_000 });
    await expect(leaks).toHaveClass(/\ball\b/);
    await expect(page.getByRole("slider", { name: "Leads answered by automation" })).toHaveAttribute("aria-valuetext", "6 of 6 leads answered");
    await expect(page.getByRole("button", { name: "With automation" })).toHaveAttribute("aria-pressed", "true");
    // the feed told the story as it went, the newest on top
    await expect(leaks.locator(".lk-feed li").first()).toHaveClass(/\bgot\b/);
  });

  test("switches between the two weeks, and stays where the visitor puts it", async ({ page }) => {
    const leaks = await openBoard(page);
    const count = leaks.locator("[data-count]");
    const withButton = page.getByRole("button", { name: "With automation" });
    const withoutButton = page.getByRole("button", { name: "Without automation" });
    await withButton.click();
    await expect(leaks).toHaveClass(/\bheld\b/);
    await expect(count).toHaveText("6", { timeout: 8000 });
    await expect(withButton).toHaveAttribute("aria-pressed", "true");
    await expect(withoutButton).toHaveAttribute("aria-pressed", "false");
    await withoutButton.click();
    await expect(count).toHaveText("0", { timeout: 8000 });
    await expect(withoutButton).toHaveAttribute("aria-pressed", "true");
    // the week without automation plays again: its leads are lost again
    await expect(leaks.locator("[data-gone]")).toHaveText("6", { timeout: 10_000 });
    // it never starts playing on its own again
    await page.waitForTimeout(2500);
    await expect(count).toHaveText("0");
  });

  test("steps the line one lead at a time with the keys, and drags it between two leads", async ({ page }) => {
    const leaks = await openBoard(page);
    const slider = page.getByRole("slider", { name: "Leads answered by automation" });
    await slider.focus();
    await page.keyboard.press("Home");
    await expect(slider).toHaveAttribute("aria-valuenow", "0", { timeout: 8000 });
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(slider).toHaveAttribute("aria-valuenow", "2", { timeout: 8000 });
    await expect(leaks.locator(".lk-row.got")).toHaveCount(2);
    await page.keyboard.press("ArrowUp");
    await expect(slider).toHaveAttribute("aria-valuenow", "1", { timeout: 8000 });
    await page.keyboard.press("End");
    await expect(slider).toHaveAttribute("aria-valuenow", "6", { timeout: 8000 });
    await expect(page.getByRole("button", { name: "With automation" })).toHaveAttribute("aria-pressed", "true");

    // drag the handle up to the gap above the fifth lead: four answered, and it settles there
    const knob = await slider.boundingBox();
    const fifth = await leaks.locator(".lk-row").nth(4).boundingBox();
    if (!knob || !fifth) throw new Error("the board is not laid out");
    await page.mouse.move(knob.x + knob.width / 2, knob.y + knob.height / 2);
    await page.mouse.down();
    await page.mouse.move(knob.x + knob.width / 2, fifth.y + 10, { steps: 8 });
    await page.mouse.move(knob.x + knob.width / 2, fifth.y - 4, { steps: 4 });
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", "4", { timeout: 8000 });
    await expect(leaks.locator(".lk-row").nth(3)).toHaveClass(/\bgot\b/);
    await expect(leaks.locator(".lk-row").nth(4)).not.toHaveClass(/\bgot\b/);
  });

  test("shows every lead both ways, with nothing moving, without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/ai-automation");
    const leaks = page.locator(".leaks");
    await leaks.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(leaks).not.toHaveClass(/\blive\b/);
    for (const line of [...WITHOUT, ...WITH]) await expect(leaks.getByText(line)).toBeVisible();
    await expect(leaks.locator(".lk-won")).toHaveCount(6);
    for (const won of await leaks.locator(".lk-won").all()) await expect(won).toBeVisible();
    for (const lost of await leaks.locator(".lk-lost").all()) await expect(lost).toBeVisible();
    // the controls only exist while it plays
    await expect(page.getByRole("slider", { name: "Leads answered by automation" })).toBeHidden();
    await expect(page.getByRole("button", { name: "With automation" })).toBeHidden();
    await context.close();
  });

  test("does not scroll sideways on a phone while the week plays", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openBoard(page);
    for (const wait of [0, 4000, 6000]) {
      await page.waitForTimeout(wait);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    }
  });
});
