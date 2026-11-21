import { expect, test } from "@playwright/test";

test.describe("Services overview", () => {
  test("renders the hero, the seven services and the shared sections", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Brand, Website And Growth,");
    await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    const services = page.locator(".p-row");
    await expect(services).toHaveCount(7);
    await expect(services.first()).toHaveAttribute("href", "/services/website-ui-ux-design");
    await expect(page.locator(".p-fc")).toHaveCount(3);
    // two running rows of 13 tools, each drawn twice for the loop
    await expect(page.locator(".p-tmr")).toHaveCount(2);
    await expect(page.locator(".p-tc")).toHaveCount(104);
    await expect(page.getByText(/Tools we use: Figma, .*TypeScript/)).toBeAttached();
    await expect(page.getByRole("button", { name: /How much does a project cost\?/ })).toHaveAttribute("aria-expanded", "true");
  });

  test("ships its title, canonical and breadcrumb structured data", async ({ page }) => {
    await page.goto("/services");
    await expect(page).toHaveTitle("Services · Naxified");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services$/);
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(graph["@graph"].map((thing: { "@type": string }) => thing["@type"])).toEqual(["BreadcrumbList", "ItemList", "FAQPage"]);
  });

  test("marks Services current on /services, and Home only on Home", async ({ page }) => {
    await page.goto("/services");
    const current = page.getByRole("navigation", { name: "Main" }).locator('[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText("Services");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  });

  test("piles each group's services and spreads them on scroll", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/services");
    const list = page.locator(".qlist").nth(2);
    const piled = async () => Number(await list.evaluate((el) => el.style.getPropertyValue("--s")));
    const scrollTo = async (offset: number) => {
      for (let i = 0; i < 3; i++) {
        const top = await list.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
        await page.evaluate((y) => window.scrollTo(0, y), top - offset);
        await page.waitForTimeout(150);
      }
    };
    await scrollTo(850);
    await expect.poll(piled).toBe(1);
    await scrollTo(150);
    await expect.poll(piled).toBe(0);
    // scrolling back up keeps the list laid out
    await scrollTo(600);
    await expect.poll(piled).toBe(0);
  });

  test("collapses each group into a dock card and lands the cards in the diagram", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/services");
    const story = page.locator(".sv-story");
    await expect(story).toHaveClass(/live/);
    const vars = () =>
      page.evaluate(() => ({
        c: [...document.querySelectorAll<HTMLElement>(".p-grp")].map((g) => Number(g.style.getPropertyValue("--c"))),
        land: Number(document.querySelector<HTMLElement>(".sv-story")!.style.getPropertyValue("--land")),
      }));
    // walk down so every step is measured
    const canvasTop = await page.locator(".eco-cv").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    for (let y = 0; y <= canvasTop - 150; y += 200) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(40);
    }
    await page.evaluate((top) => window.scrollTo(0, top), canvasTop - 150);
    await expect.poll(async () => (await vars()).land).toBe(1);
    expect((await vars()).c).toEqual([1, 1, 1]);
    await expect(page.locator(".eco-tools li")).toHaveCount(15);
    await expect(page.locator(".eco-gc")).toHaveCount(3);
    // the tools come in only once the groups have landed, and name themselves on hover
    await expect(page.locator(".eco")).toHaveClass(/landed/);
    const tool = page.locator(".eco-tools li").first();
    await expect.poll(() => tool.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    await tool.hover();
    await expect.poll(() => tool.locator(".eco-tip").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    await expect(tool.locator(".eco-tip")).toHaveText("Figma");
  });

  for (const width of [390, 820, 1024]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/services");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    });
  }
});
