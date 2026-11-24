import { expect, test, type Page } from "@playwright/test";

// AI Automation: "Your AI Assistant" (the live chat beside the business brain) and "Inside A Workflow" (the workflow
// canvas with its inspector and run log).
const PAGE = "/services/ai-automation";
const assistant = (page: Page) => page.locator('section[aria-label="Your AI assistant"]');
const workflow = (page: Page) => page.locator('section[aria-label="Inside a workflow"]');

test.describe("AI Automation, Your AI Assistant", () => {
  test("plays a conversation: the question types in, the brain is checked, the answer comes in word by word", async ({ page }) => {
    await page.goto(PAGE);
    const section = assistant(page);
    await section.locator(".aa-pns").scrollIntoViewIfNeeded();
    await expect(section.locator(".aa-chat")).toHaveClass(/live/);
    const chat = section.locator("#aa-pn-cleaning");
    // the customer's message types into the box before it is sent
    await expect(chat.locator("[data-composer]")).toHaveText(/^Hi, do you/, { timeout: 8_000 });
    await expect(chat.locator(".aa-msgs > li").first()).toHaveClass(/\bin\b/, { timeout: 8_000 });
    // the assistant thinks: what it looks up lights in the brain and in its bubble
    await expect(chat.locator(".aa-msgs > li.a").first()).toHaveClass(/think/, { timeout: 6_000 });
    await expect(section.locator('.aa-brain [data-know="services"]')).toHaveClass(/lit|seen/, { timeout: 6_000 });
    await expect(chat.locator('.aa-msgs > li.a .src [data-know="services"]').first()).toHaveClass(/on/);
    // then answers, and what it did lights in the brain
    await expect(chat.locator(".aa-msgs > li.a").first()).toHaveClass(/tags/, { timeout: 10_000 });
    await expect(section.locator('.aa-brain [data-act="answers"]')).toHaveClass(/lit/);
    await expect(section.locator('.aa-brain [data-ch="whatsapp"]')).toHaveClass(/on/);
  });

  test("picks a conversation from the tabs, by click and by arrow key, and pauses", async ({ page }) => {
    await page.goto(PAGE);
    const section = assistant(page);
    await section.locator(".aa-pns").scrollIntoViewIfNeeded();
    const plumber = section.getByRole("tab", { name: /Plumber/ });
    await plumber.click();
    await expect(plumber).toHaveAttribute("aria-selected", "true");
    await expect(section.locator("#aa-pn-plumbing")).toBeVisible();
    await expect(section.locator("#aa-pn-cleaning")).toBeHidden();
    // it plays the picked conversation from the start, on its own channel
    await expect(section.locator("#aa-pn-plumbing .aa-msgs > li").first()).toHaveClass(/\bin\b/, { timeout: 8_000 });
    await expect(section.locator('.aa-brain [data-ch="web"]')).toHaveClass(/on/);

    await page.keyboard.press("ArrowRight");
    const salon = section.getByRole("tab", { name: /Hair Salon/ });
    await expect(salon).toBeFocused();
    await expect(salon).toHaveAttribute("aria-selected", "true");

    const pause = section.getByRole("button", { name: /Pause the example conversations/ });
    await pause.click();
    await expect(section.getByRole("button", { name: /Play the example conversations/ })).toHaveAttribute("aria-pressed", "true");
  });

  test("ends a conversation with its booking, or its handover", async ({ page }) => {
    await page.goto(PAGE);
    const section = assistant(page);
    await section.locator(".aa-pns").scrollIntoViewIfNeeded();
    await section.getByRole("tab", { name: /Hair Salon/ }).click();
    const chat = section.locator("#aa-pn-salon");
    await expect(chat).toHaveClass(/\bout\b/, { timeout: 25_000 });
    await expect(chat.locator(".aa-out.ho")).toContainText("Sent to your team");
    await expect(chat).toHaveClass(/saved/, { timeout: 3_000 });
  });

  test("shows every conversation whole with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PAGE);
    const section = assistant(page);
    await section.locator(".aa-pns").scrollIntoViewIfNeeded();
    await expect(section.locator(".aa-chat")).not.toHaveClass(/live/);
    await expect(section.getByRole("button", { name: /Pause/ })).toBeHidden();
    const chat = section.locator("#aa-pn-cleaning");
    await expect(chat.getByText("You are booked for Saturday at 2 PM.", { exact: false })).toBeVisible();
    await expect(chat.locator(".aa-out")).toBeVisible();
    await expect(chat.getByText("Booking saved to your calendar and CRM")).toBeVisible();
    await expect(chat.locator(".th").first()).toBeHidden();
    await section.getByRole("tab", { name: /Plumber/ }).click();
    await expect(section.locator("#aa-pn-plumbing").getByText("Emergency call-out, ceiling leak")).toBeVisible();
    await context.close();
  });
});

test.describe("AI Automation, Inside A Workflow", () => {
  test("plays a run: each node runs and shows what it did, the log ticks and the part lights", async ({ page }) => {
    await page.goto(PAGE);
    const section = workflow(page);
    await section.locator(".ai-canvas").scrollIntoViewIfNeeded();
    await expect(section.locator(".ai-wf")).toHaveClass(/live/);
    await expect(section.locator('[data-node="form"]')).toHaveClass(/done/, { timeout: 6_000 });
    await expect(section.locator('.ai-log li.in[data-run="replies"]')).toHaveCount(1);
    await expect(section.locator('[data-node="text"]')).toHaveClass(/\brun\b/, { timeout: 6_000 });
    await expect(section.locator('.ai-parts [data-kind="action"]')).toHaveClass(/on/);
    await expect(section.locator('[data-node="text"]')).toHaveClass(/done/, { timeout: 6_000 });
    await expect(section.locator('[data-node="text"] em[data-run="replies"]')).toBeVisible();
    await expect(section.locator('.ln[data-to="text"]')).toHaveClass(/lit/);
    await expect(section.locator('.ai-log li.in[data-run="replies"]')).toHaveCount(2);
    // the data travels along the connector into the next node
    await expect(section.locator(".ai-pk")).toHaveClass(/on/, { timeout: 6_000 });
  });

  test("jumps to a node and steps through the run in the inspector", async ({ page }) => {
    await page.goto(PAGE);
    const section = workflow(page);
    await section.locator(".ai-canvas").scrollIntoViewIfNeeded();
    // a node on the other branch switches to the run that passes through it, and holds there
    await section.locator('[data-node="call"]').click();
    await expect(section.getByRole("button", { name: /Run 2/ })).toHaveAttribute("aria-pressed", "true");
    await expect(section.getByRole("button", { name: /Play the example run/ })).toHaveAttribute("aria-pressed", "true");
    const inspector = section.locator(".ai-insp");
    await expect(inspector).toContainText("Ask your team to call");
    await expect(inspector).toContainText("Call task for Alex, due today");
    await expect(inspector).toContainText("Step 5 of 7");
    await expect(section.locator('[data-node="call"]')).toHaveClass(/sel/);
    await expect(section.locator('.ai-log li.in[data-run="silent"]')).toHaveCount(5);

    await inspector.getByRole("button", { name: "Next step" }).click();
    await expect(inspector).toContainText("Wait one day");
    await inspector.getByRole("button", { name: "Previous step" }).click();
    await inspector.getByRole("button", { name: "Previous step" }).click();
    await expect(inspector).toContainText("Did they reply?");
    await expect(inspector).toContainText("No reply yet");

    // a run button plays that run from the start
    await section.getByRole("button", { name: /Run 1/ }).click();
    await expect(section.getByRole("button", { name: /Run 1/ })).toHaveAttribute("aria-pressed", "true");
    await expect(section.getByRole("button", { name: /Pause the example run/ })).toBeVisible();
    await expect(section.locator('[data-node="form"]')).toHaveClass(/done/, { timeout: 6_000 });
  });

  test("shows the run whole with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PAGE);
    const section = workflow(page);
    await section.locator(".ai-canvas").scrollIntoViewIfNeeded();
    await expect(section.locator(".ai-wf")).not.toHaveClass(/live/);
    await expect(section.getByText("Owner notified on WhatsApp")).toBeVisible();
    await expect(section.locator('.ai-log li[data-run="replies"]:visible')).toHaveCount(7);
    await expect(section.locator(".ai-parts li")).toHaveCount(5);
    // the buttons still show each step in the inspector
    await section.locator('[data-node="day"]').click();
    await expect(section.locator(".ai-insp")).toContainText("Picked up next day, 10:00 AM");
    await expect(section.getByText("Friendly follow-up sent")).toBeVisible();
    await context.close();
  });
});
