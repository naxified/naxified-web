import { expect, test } from "@playwright/test";

test.describe("Partnership", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/partners");
  });

  test("shows the banner and every section of the artboard", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Partner With Us.");
    for (const name of [
      "Pick The Way",
      "Two Programs,",
      "Your Brand On Everything.",
      "From Brief To Launch,",
      "Refer A Client.",
      "Clear Rules,",
      "A Real Team",
      "Questions About",
      "Become A Partner",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name: new RegExp(name) })).toBeVisible();
    }
    await expect(page.getByRole("table", { name: "White label and affiliate programs compared" }).getByRole("row")).toHaveCount(9);
    await expect(page.locator(".pt-s4")).toHaveCount(4);
  });

  test("is linked from the footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer").getByRole("link", { name: "Partnership" })).toHaveAttribute("href", "/partners");
  });

  test("switches between what the client sees and what happens behind it", async ({ page }) => {
    const client = page.getByRole("tab", { name: "What Your Client Sees" });
    const behind = page.getByRole("tab", { name: "Behind The Scenes" });
    await expect(client).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Sarah from Your Agency")).toBeVisible();
    await behind.click();
    await expect(behind).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("# partner-youragency")).toBeVisible();
    await expect(page.getByText("Sarah from Your Agency")).toBeHidden();
    // the arrow keys move between the two tabs
    await behind.press("ArrowLeft");
    await expect(client).toBeFocused();
    await expect(client).toHaveAttribute("aria-selected", "true");
  });

  test("estimates what referrals earn", async ({ page }) => {
    const calculator = page.locator(".pt-calc");
    // its sliders glide into place on their own once it is seen
    await calculator.scrollIntoViewIfNeeded();
    await expect(calculator.locator(".pt-out")).toContainText("$1,200");
    await expect(calculator.locator(".pt-out")).toContainText("$7,200");
    // (again until the page has hydrated and the slider answers; a value set before then sticks, so move it first)
    await expect(async () => {
      await page.getByLabel("Average Project Value").fill("9500");
      await page.getByLabel("Average Project Value").fill("10000");
      await expect(calculator.locator(".pt-rl b").first()).toHaveText("$10,000", { timeout: 500 });
    }).toPass();
    await page.getByLabel("Clients You Refer A Year").fill("12");
    await expect(calculator.locator(".pt-rl b").nth(1)).toHaveText("12");
    await expect(calculator.locator(".pt-out")).toContainText("$2,000");
    await expect(calculator.locator(".pt-out")).toContainText("$24,000");
    await expect(calculator.locator(".pt-out")).toContainText("About $2,000 a month");
  });

  test("opens one question at a time", async ({ page }) => {
    const first = page.getByRole("button", { name: "What is the difference between the two programs?" });
    const second = page.getByRole("button", { name: "Will my clients find out that I work with you?" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "false");
  });

  test("asks for a name and a valid email before sending", async ({ page }) => {
    const form = page.getByRole("form", { name: "Partner application" });
    await form.getByRole("button", { name: /Send Application/ }).click();
    await expect(form.getByText("Please add your name.")).toBeVisible();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(form.getByLabel("Your Name")).toBeFocused();
    await form.getByLabel("Your Name").fill("Jane Carter");
    await expect(form.getByText("Please add your name.")).toHaveCount(0);
  });

  test("chooses the program from its card and sends an affiliate application", async ({ page }) => {
    let sent: Record<string, unknown> = {};
    await page.route("**/api/contact", async (route) => {
      sent = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({ json: { ok: true } });
    });
    await page.getByRole("link", { name: /Join The Affiliate Program/ }).click();
    const form = page.getByRole("form", { name: "Partner application" });
    await expect(form.getByRole("radio", { name: "Affiliate Partner" })).toHaveAttribute("aria-checked", "true");
    // the affiliate questions replace the white label ones
    await expect(form.getByRole("button", { name: "Social Media" })).toBeVisible();
    await expect(form.getByRole("button", { name: "Website Development" })).toHaveCount(0);
    await form.getByLabel("Your Name").fill("Jane Carter");
    await form.getByLabel("Email", { exact: true }).fill("jane@agency.com");
    await form.getByRole("button", { name: "Consultant" }).click();
    await form.getByRole("button", { name: "Social Media" }).click();
    await expect(form.getByRole("button", { name: "Social Media" })).toHaveAttribute("aria-pressed", "true");
    await form.getByRole("button", { name: /Send Application/ }).click();
    const done = page.getByRole("status");
    await expect(done).toContainText("Thanks, Jane.");
    await expect(done).toContainText("Affiliate Partner");
    await expect(done).toContainText("Consultant");
    expect(sent).toMatchObject({
      kind: "partner",
      program: "affiliate",
      name: "Jane Carter",
      email: "jane@agency.com",
      role: "Consultant",
      services: [],
      channels: ["Social Media"],
      company: "",
    });
    await page.getByRole("button", { name: /Start A New Application/ }).click();
    await expect(form.getByLabel("Your Name")).toHaveValue("");
  });

  test("sends the white label answers only for white label", async ({ page }) => {
    let sent: Record<string, unknown> = {};
    await page.route("**/api/contact", async (route) => {
      sent = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({ json: { ok: true } });
    });
    const form = page.getByRole("form", { name: "Partner application" });
    await form.getByLabel("Your Name").fill("Sam Lee");
    await form.getByLabel("Email", { exact: true }).fill("sam@studio.com");
    await form.getByRole("button", { name: "SEO & AEO", exact: true }).click();
    await form.getByRole("button", { name: "3 to 5" }).click();
    await form.getByRole("button", { name: /Send Application/ }).click();
    await expect(page.getByRole("status")).toContainText("White Label Partner");
    expect(sent).toMatchObject({ kind: "partner", program: "white-label", services: ["SEO & AEO"], volume: "3 to 5", channels: [] });
  });

  test("offers WhatsApp when the application cannot go out", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 503, json: { error: "The form cannot send right now." } }));
    const form = page.getByRole("form", { name: "Partner application" });
    await form.getByLabel("Your Name").fill("Jane Carter");
    await form.getByLabel("Email", { exact: true }).fill("jane@agency.com");
    await form.getByRole("button", { name: /Send Application/ }).click();
    const alert = page.locator(".pt-fail");
    await expect(alert).toContainText("The form cannot send right now.");
    await expect(alert.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/14786549481\?text=Hi%20Habib%2C%20I'm%20Jane%20Carter/);
  });

  test("checks an application again at the server", async ({ request }) => {
    const bad = await request.post("/api/contact", { data: { kind: "partner", program: "reseller", name: "Jane", email: "jane@agency.com" } });
    expect(bad.status()).toBe(422);
    const noName = await request.post("/api/contact", { data: { kind: "partner", program: "affiliate", name: "", email: "jane@agency.com" } });
    expect(noName.status()).toBe(422);
  });
});

// The artboard is 1440px wide; below that the page must reflow, never scroll sideways.
for (const width of [390, 768, 1024, 1180, 1280]) {
  test(`Partnership has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/partners");
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(width);
  });
}
