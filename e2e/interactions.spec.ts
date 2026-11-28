import { expect, test, type Page } from "@playwright/test";

// The scroll- and pointer-driven parts added with the new canvas and the client's requests.

const scrollTo = async (page: Page, y: number) => {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  // the components measure on the next animation frame
  await page.waitForTimeout(150);
};
const pageTop = (page: Page, selector: string) => page.evaluate((s) => document.querySelector(s)!.getBoundingClientRect().top + window.scrollY, selector);
// Sections below the fold render as they approach (content-visibility), which moves what follows them, so
// the offset is measured again once the page has scrolled near it.
const scrollPast = async (page: Page, selector: string, offset: number) => {
  for (let i = 0; i < 3; i++) await scrollTo(page, (await pageTop(page, selector)) + offset);
};

test.describe("Pinned sections", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("pins the About statement and moves the highlight through it, three words at a time", async ({ page }) => {
    await page.goto("/");
    const lit = page.locator("#about .n-w.on");
    await expect(lit).toHaveText(["We're", "a", "design,"]);
    await scrollPast(page, "#about", 400);
    await expect(lit).toHaveCount(3);
    await expect(lit.first()).not.toHaveText("We're");
    // pinned mid-screen: 50vh - 190px on a 900px window
    const wrapTop = await page.locator("#about > .wrap").evaluate((el) => el.getBoundingClientRect().top);
    expect(wrapTop).toBe(260);
    await scrollPast(page, "#about", 1300);
    await expect(lit).toHaveText(["the", "final", "sale."]);
  });

  test("holds the Selected Work stage and walks through the projects", async ({ page }) => {
    await page.goto("/");
    await scrollPast(page, ".nw-pin", 1400);
    const stageTop = await page.locator(".nw-stage").evaluate((el) => el.getBoundingClientRect().top);
    expect(stageTop).toBe(0);
    const p = Number(await page.locator(".nw-pin").evaluate((el) => el.style.getPropertyValue("--p")));
    expect(p).toBeGreaterThan(1);
    expect(p).toBeLessThan(3);
    await scrollPast(page, ".nw-pin", 3000);
    expect(Number(await page.locator(".nw-pin").evaluate((el) => el.style.getPropertyValue("--p")))).toBe(4);
  });
});

test.describe("Video reviews", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("plays on its own while on screen", async ({ page }) => {
    await page.clock.install();
    await page.goto("/");
    // bring the track high enough for the pile to have spread into the row
    await scrollPast(page, ".vf-view", -120);
    await page.mouse.move(5, 890);
    const track = page.locator(".vf-trk");
    await expect(track).toHaveClass(/\bp0\b/);
    await page.clock.runFor(6500);
    await expect(track).toHaveClass(/\bp1\b/);
  });

  test("arrives as a pile and spreads into the row on scroll", async ({ page }) => {
    await page.goto("/");
    const view = page.locator(".vf-view");
    const piled = async () => Number(await view.evaluate((el) => el.style.getPropertyValue("--s")));
    await scrollPast(page, ".vf-view", -850);
    await expect.poll(piled).toBe(1);
    const second = page.locator(".vf").nth(1);
    expect((await second.boundingBox())!.x).toBeLessThan(200);
    await scrollPast(page, ".vf-view", -120);
    await expect.poll(piled).toBe(0);
    expect((await second.boundingBox())!.x).toBeGreaterThan(800);
    // scrolling back up leaves the row as it is
    await scrollPast(page, ".vf-view", -600);
    await expect.poll(piled).toBe(0);
  });

  test("changes card on a drag without opening the video", async ({ page }) => {
    await page.goto("/");
    const view = page.locator(".vf-view");
    const track = page.locator(".vf-trk");
    // Retried until the page has hydrated and the section has rendered (it is content-visibility: auto, so
    // its layout settles only once it is near the viewport).
    await expect(async () => {
      await view.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      const box = (await view.boundingBox())!;
      const y = box.y + 250;
      // the sections above may still be settling their height: drag only once the cards are on screen,
      // or the press lands off the page and starts a text selection instead
      expect(y).toBeLessThan(page.viewportSize()!.height);
      await page.mouse.move(900, y);
      await page.mouse.down();
      for (let x = 900; x >= 650; x -= 25) {
        await page.mouse.move(x, y);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
      await expect(track).not.toHaveClass(/\bp0\b/, { timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await expect(track).toHaveClass(/\bp1\b/);
    await expect(view).not.toHaveClass(/dragging/);
    expect(page.url()).not.toContain("vimeo");
  });
});

test.describe("Recent Work", () => {
  test("names the tools with their logos, TypeScript among them", async ({ page }) => {
    await page.goto("/");
    const row = page.locator(".rw-kw.tools");
    await expect(row.locator(".k", { hasText: "TypeScript" }).first()).toBeAttached();
    expect(await row.locator(".k").count()).toBe(await row.locator(".k img.tl-ic").count());
  });
});

test.describe("Services", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("starts the showcase autoplay once the section is in view", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#services");
    await expect(section).not.toHaveClass(/n-play/);
    await expect(async () => {
      await section.scrollIntoViewIfNeeded();
      await expect(section).toHaveClass(/n-play/, { timeout: 1000 });
    }).toPass({ timeout: 15000 });
  });

  test("moves to the next service when the progress line fills", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#services");
    // arrive at the section's top, as a visitor does: deeper in, the page scroll picks a later service itself
    await expect(async () => {
      await section.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY));
      await expect(section).toHaveClass(/n-play/, { timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await expect(page.getByRole("tab", { name: /Website UI/ })).toHaveAttribute("aria-selected", "true");
    await page.mouse.move(5, 890);
    // finish the first tab's progress animation instead of waiting 10.5 seconds
    await page.locator(".sl-row.on .n-pr").evaluate((el) => el.getAnimations().forEach((a) => a.finish()));
    await expect(page.getByRole("tab", { name: /Website Development/ })).toHaveAttribute("aria-selected", "true");
  });
});

test.describe("Header", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("spans the content column once the page has scrolled", async ({ page }) => {
    await page.goto("/");
    await page.mouse.wheel(0, 1600);
    const header = page.locator("header.g-nav");
    await expect(header).toHaveClass(/stuck/);
    // the pill eases in (scale .98 to 1), so read its size once it has landed
    await expect.poll(async () => Math.round((await header.boundingBox())!.width)).toBe(1280);
    const box = (await header.boundingBox())!;
    expect(Math.round(box.x)).toBe(80);
    expect(Math.round(box.height)).toBe(72);
  });
});

test.describe("Marquee rows", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("follow a drag and pause while held", async ({ page }) => {
    await page.goto("/");
    const row = page.locator(".rv-row.l");
    const offset = () => row.locator(".trk").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    await expect(async () => {
      await row.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      const box = (await row.boundingBox())!;
      const y = box.y + box.height / 2;
      await page.mouse.move(900, y);
      await page.mouse.down();
      const before = await offset();
      for (let x = 900; x >= 700; x -= 20) {
        await page.mouse.move(x, y);
        await page.waitForTimeout(16);
      }
      await expect(row).toHaveClass(/dragging/, { timeout: 500 });
      const moved = (await offset()) - before;
      await page.mouse.up();
      expect(moved).toBeLessThan(-150);
    }).toPass({ timeout: 15000 });
    await expect(row).not.toHaveClass(/dragging/);
  });
});

test.describe("Services scroll", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("pins the tabs and moves through the services with the page scroll", async ({ page }) => {
    await page.goto("/");
    const body = page.locator("#services .body");
    const selected = page.locator('#services [role="tab"][aria-selected="true"] .nm');
    // the pin starts when the room after the tabs reaches the bottom of the pinned block (113px + 746px)
    const pinnedAt = async (d: number) => {
      for (let i = 0; i < 3; i++) {
        const top = await page.evaluate(() => document.querySelector(".sv-pin-space")!.getBoundingClientRect().top + window.scrollY);
        await page.evaluate((y) => window.scrollTo(0, y), top - 859 + d);
        await page.waitForTimeout(150);
      }
    };
    await page.mouse.move(5, 890);
    await pinnedAt(800);
    expect(await body.evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(113);
    await expect(selected).toHaveText("Brand Identity Design");
    await pinnedAt(1500);
    await expect(selected).toHaveText("AI Automation");
  });
});
