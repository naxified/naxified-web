import { expect, test, type Locator, type Page } from "@playwright/test";

// The AI Automation page's workflows bento, its "How it works" timeline and its tools constellation.
const PAGE = "/services/ai-automation";

const allFinished = (page: Page, selector: string, timeout = 10_000) =>
  page.waitForFunction(
    (sel) => [...document.querySelectorAll(sel)].every((root) => root.getAnimations({ subtree: true }).every((animation) => animation.playState !== "running")),
    selector,
    { timeout },
  );

// Whether every moving part under `root` (matching `parts`) has come to rest exactly where its stylesheet draws it:
// its finished look, compared with its look once its animations are taken away.
const restsAsDrawn = (root: Locator, parts: string) =>
  root.evaluate((box, selector) => {
    const read = (el: Element) => {
      const style = getComputedStyle(el);
      const scale = style.scale === "1" ? "none" : style.scale;
      const translate = ["0px", "0px 0px"].includes(style.translate) ? "none" : style.translate;
      return `${Number(style.opacity).toFixed(2)} ${translate} ${scale} ${style.clipPath}`;
    };
    const els = [...box.querySelectorAll(selector)];
    const played = els.map(read);
    for (const el of els) for (const animation of el.getAnimations()) animation.cancel();
    return els.filter((el, index) => played[index] !== read(el)).map((el) => `${el.className}: ${played[els.indexOf(el)]} / ${read(el)}`);
  }, parts);

test.describe("AI Automation workflows", () => {
  test("runs each workflow on its card as it comes into view, the timer stopping at 8s", async ({ page }) => {
    await page.goto(PAGE);
    const board = page.locator(".aw");
    await expect(board).toHaveClass(/\bjs\b/);
    await expect(board.locator(":scope > article")).toHaveCount(8);
    await expect(board.locator(":scope > article h3")).toHaveText([
      "Speed To Lead",
      "Missed-Call Text Back",
      "AI Assistant",
      "Lead Nurture",
      "Reminders And Rebooking",
      "Quotes And Invoices",
      "Review Requests",
      "Win-Back Campaigns",
    ]);
    // below the screen, every small screen waits on its first frame
    const lead = board.locator(".aw-lead");
    await expect(lead).not.toHaveClass(/\brun\b/);
    expect(await lead.locator(".bb").evaluate((el) => getComputedStyle(el).animationPlayState)).toBe("paused");
    await lead.scrollIntoViewIfNeeded();
    await expect(lead).toHaveClass(/\brun\b/);
    // the timer counts up and stops on 8s (eight steps of 22px), and the reply goes out
    await expect.poll(() => lead.locator(".sp").evaluate((el) => getComputedStyle(el).translate), { timeout: 6000 }).toBe("0px -176px");
    await expect(lead.locator(".bb")).toHaveCSS("opacity", "1", { timeout: 6000 });
  });

  test("keeps the workflows running one at a time, and runs the one pointed at", async ({ page }) => {
    await page.goto(PAGE);
    const board = page.locator(".aw");
    await board.locator(".aw-remind").scrollIntoViewIfNeeded();
    // a card on screen is marked running, with its light round the border
    await expect(board.locator(":scope > article.now")).toHaveCount(1, { timeout: 8000 });
    const invoice = board.locator(".aw-invoice");
    await invoice.hover();
    await expect(invoice).toHaveClass(/\bnow\b/);
    await expect(board.locator(":scope > article.now")).toHaveCount(1);
    // the light fades in round the pointed card
    await expect.poll(() => invoice.evaluate((el) => Number(getComputedStyle(el, "::after").opacity))).toBeGreaterThan(0);
    // its invoice is stamped paid again, ending exactly as drawn
    await allFinished(page, ".aw-invoice .awd-invoice");
    expect(await invoice.locator(".stp").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    expect(await restsAsDrawn(invoice, ".awd-invoice *")).toEqual([]);
  });

  test("shows every workflow done without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PAGE);
    const board = page.locator(".aw");
    await board.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(board).not.toHaveClass(/\bjs\b/);
    for (const part of [
      ".awd-lead .bb",
      ".awd-call .ok",
      ".awd-ai .bk",
      ".awd-nurture .sk b",
      ".awd-remind .rb",
      ".awd-invoice .stp",
      ".awd-review .sr i",
      ".awd-winback .ok",
    ]) {
      const el = board.locator(part).last();
      expect(await el.evaluate((node) => getComputedStyle(node).animationName)).toBe("none");
      await expect(el).toBeVisible();
    }
    expect(await board.locator(".awd-lead .sp").evaluate((el) => getComputedStyle(el).translate)).toBe("0px -176px");
    await expect(board.locator(":scope > article.now")).toHaveCount(0);
    await context.close();
  });
});

test.describe("AI Automation how it works", () => {
  test("draws the line down the steps with the scroll, building each step as the line reaches it", async ({ page }) => {
    await page.goto(PAGE);
    const line = page.locator(".ah");
    await expect(line).toHaveClass(/\bjs\b/);
    const steps = line.locator(":scope > .ah-s");
    await expect(steps).toHaveCount(4);
    await expect(steps.locator("h3")).toHaveText(["Map", "Teach And Write", "Build And Test", "Launch And Watch"]);
    await expect(line.locator(".ah-gt b")).toHaveText(["You Approve The Map", "You Approve The Brain And Wording", "You Test It Yourself"]);
    // nothing reached while the timeline is below the screen
    await expect(line.locator("[data-stop].in")).toHaveCount(0);
    // the first step is reached, not yet its approval
    await steps.first().locator(".ah-dot").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 200));
    await expect(steps.first()).toHaveClass(/\bin\b/);
    await expect(line.locator(".ah-gt").first()).not.toHaveClass(/\bin\b/);
    const early = Number(await line.evaluate((el) => el.style.getPropertyValue("--p")));
    expect(early).toBeGreaterThan(0);
    expect(early).toBeLessThan(0.5);
    // to the end: the line is drawn, every step, approval and Live reached
    await line.locator(".ah-live").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 700));
    await expect(line.locator("[data-stop]:not(.in)")).toHaveCount(0);
    await expect.poll(() => line.evaluate((el) => Number(el.style.getPropertyValue("--p")))).toBe(1);
    // and each part ends exactly as drawn
    await allFinished(page, ".ah");
    expect(await restsAsDrawn(line, ".ah-vs *, .ah-gt b, .ah-gt .sh, .ah-live .fl")).toEqual([]);
  });

  test("shows the timeline drawn and every step whole without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PAGE);
    const line = page.locator(".ah");
    await line.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(line).not.toHaveClass(/\bjs\b/);
    expect(await line.evaluate((el) => getComputedStyle(el, "::after").scale)).toBe("1");
    for (const part of [".ahv-map .lm", ".ahv-write .vc", ".ahv-test .rn b", ".ahv-watch .ch i", ".ah-gt b", ".ah-live .fl"]) {
      const el = line.locator(part).last();
      expect(await el.evaluate((node) => getComputedStyle(node).animationName)).toBe("none");
      await expect(el).toBeVisible();
    }
    await context.close();
  });
});

test.describe("AI Automation tools", () => {
  test("plays one connection at a time through the hub, saying what happened", async ({ page }) => {
    await page.goto(PAGE);
    const run = page.locator(".tc-run");
    await expect(run).toHaveClass(/\blive\b/);
    await expect(run.locator(".tc-cap li")).toHaveCount(6);
    await run.locator(".tc-st").scrollIntoViewIfNeeded();
    await expect(run).toHaveAttribute("data-step", "0");
    // a light runs in from WhatsApp and the caption says where it lands
    await expect(run.locator(".tc-cap li.cur")).toContainText("HubSpot");
    await expect(run.locator(".tc-sp .cm.on").first()).toBeVisible({ timeout: 4000 });
    await expect(run).toHaveAttribute("data-step", "1", { timeout: 6000 });
    await expect(run.locator(".tc-cap li.cur")).toContainText("Facebook");
    const shown = await run.locator(".tc-cap li").evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity !== "0").length);
    expect(shown).toBeLessThanOrEqual(2);
    // the orbits turn
    expect(await run.locator(".tc-o.out").evaluate((el) => getComputedStyle(el).animationName)).toBe("tcn-turn");
  });

  test("lights a group's tools on the orbits from its filter, with the mouse or the keyboard", async ({ page }) => {
    await page.goto(PAGE);
    const tools = page.locator(".tc");
    await expect(tools).toHaveClass(/\bjs\b/);
    const crm = page.getByRole("button", { name: "CRM And Calendars", exact: true });
    await expect(crm).toHaveAttribute("aria-pressed", "false");
    await crm.scrollIntoViewIfNeeded();
    await crm.click();
    await expect(crm).toHaveAttribute("aria-pressed", "true");
    await page.mouse.move(5, 5);
    await expect(tools).toHaveAttribute("data-cat", "crm");
    await expect
      .poll(() =>
        tools
          .locator('.tc-n[data-g="crm"] .up')
          .first()
          .evaluate((el) => getComputedStyle(el).opacity),
      )
      .toBe("1");
    await expect
      .poll(() =>
        tools
          .locator('.tc-n[data-g="messages"] .up')
          .first()
          .evaluate((el) => Number(getComputedStyle(el).opacity)),
      )
      .toBeLessThan(0.5);
    // another group takes over, and pressing it again shows every tool
    const ai = page.getByRole("button", { name: "AI Models", exact: true });
    await ai.focus();
    await page.keyboard.press("Enter");
    await expect(ai).toHaveAttribute("aria-pressed", "true");
    await expect(crm).toHaveAttribute("aria-pressed", "false");
    await expect(tools).toHaveAttribute("data-cat", "ai");
    await page.keyboard.press("Space");
    await expect(ai).toHaveAttribute("aria-pressed", "false");
    await expect(tools).not.toHaveAttribute("data-cat");
  });

  test("shows every tool and example connection without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PAGE);
    const run = page.locator(".tc-run");
    await run.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(run).not.toHaveClass(/\blive\b/);
    expect(await run.locator(".tc-o.out").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    for (const caption of await run.locator(".tc-cap li").all()) await expect(caption).toBeVisible();
    await expect(run.locator(".tc-n")).toHaveCount(13);
    // the filters still work
    await page.getByRole("button", { name: "Messages", exact: true }).click();
    await expect(page.locator(".tc")).toHaveAttribute("data-cat", "messages");
    await context.close();
  });

  test("lists every group and tool without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(PAGE);
    await expect(page.locator(".tc")).not.toHaveClass(/\bjs\b/);
    await expect(page.locator(".tc-g li")).toHaveCount(13);
    await expect(page.locator(".tc-g p")).toHaveCount(4);
    for (const caption of await page.locator(".tc-cap li").all()) await expect(caption).toBeVisible();
    await context.close();
  });
});
