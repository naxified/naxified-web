import { expect, test } from "@playwright/test";

test.describe("Contact", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("shows the form, the direct lines, both offices and the questions, and marks Contact current", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Let's Talk About");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact Us" })).toHaveAttribute("aria-current", "page");
    for (const name of ["Tell Us About Your Project", "Prefer To Talk", "Where To", "Questions Before"]) {
      await expect(page.getByRole("heading", { name: new RegExp(name) })).toBeVisible();
    }
    await expect(page.locator(".xc-off article")).toHaveCount(2);
    // the office clocks fill in from the visitor's browser
    await expect(page.locator(".xc-off .tm").first()).toContainText(/\d{1,2}:\d{2}\s?(AM|PM)/);
  });

  test("asks for a name and a valid email before sending", async ({ page }) => {
    await page.getByRole("button", { name: /Send Your Message/ }).click();
    await expect(page.getByText("Please add your name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(page.getByLabel("Your Name")).toBeFocused();
    await page.getByLabel("Your Name").fill("Jane Carter");
    await expect(page.getByText("Please add your name.")).toHaveCount(0);
  });

  test("picks services and a budget, sends, and thanks the visitor by name", async ({ page }) => {
    let sent: Record<string, unknown> = {};
    await page.route("**/api/contact", async (route) => {
      sent = route.request().postDataJSON() as Record<string, unknown>;
      await route.fulfill({ json: { ok: true } });
    });
    await page.getByLabel("Your Name").fill("Jane Carter");
    await page.getByLabel("Email", { exact: true }).fill("jane@company.com");
    await page.getByRole("button", { name: /Service Needed/ }).click();
    await page.getByRole("option", { name: "Website Design" }).click();
    await page.getByRole("option", { name: "SEO & AEO" }).click();
    await expect(page.getByRole("button", { name: /Service Needed/ })).toContainText("Website Design +1");
    await page.locator(".xc-ov").click();
    await page.getByRole("button", { name: /Project Budget/ }).click();
    await page.getByRole("option", { name: "$2,000 to $5,000" }).click();
    await page.getByRole("button", { name: /Send Your Message/ }).click();
    await expect(page.getByRole("status")).toContainText("Thanks, Jane.");
    await expect(page.getByRole("status")).toContainText("Website Design, SEO & AEO");
    expect(sent).toMatchObject({
      name: "Jane Carter",
      email: "jane@company.com",
      services: ["Website Design", "SEO & AEO"],
      budget: "$2,000 to $5,000",
      company: "",
    });
    // and back to an empty form
    await page.getByRole("button", { name: /Send Another Message/ }).click();
    await expect(page.getByLabel("Your Name")).toHaveValue("");
  });

  test("offers WhatsApp when the email cannot go out", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 503, json: { error: "The form cannot send right now." } }));
    await page.getByLabel("Your Name").fill("Jane Carter");
    await page.getByLabel("Email", { exact: true }).fill("jane@company.com");
    await page.getByRole("button", { name: /Send Your Message/ }).click();
    const alert = page.locator(".xc-fail");
    await expect(alert).toContainText("The form cannot send right now.");
    await expect(alert.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/14786549481\?text=Hi%20Habib%2C%20I'm%20Jane%20Carter/);
  });

  test("refuses a message without a name at the server", async ({ request }) => {
    const response = await request.post("/api/contact", { data: { name: "", email: "jane@company.com" } });
    expect(response.status()).toBe(422);
  });

  test("opens one question at a time", async ({ page }) => {
    const first = page.getByRole("button", { name: "How much does a project cost?" });
    const second = page.getByRole("button", { name: "How long does a project take?" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
  });

  test("does not scroll sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/contact");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  });
});
