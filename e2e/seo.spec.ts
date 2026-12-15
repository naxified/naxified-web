import { expect, test } from "@playwright/test";

// Site rule: every page in the sitemap passes these checks, so a new page is covered as soon as it is listed.
test("every page in the sitemap has its SEO basics", async ({ page, request }) => {
  // one test walks every page, so it needs longer than the default as the sitemap grows
  test.setTimeout(180_000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
  expect(paths.length).toBeGreaterThan(0);

  for (const path of paths) {
    await test.step(path, async () => {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      const head = page.locator("head");
      // a title and a description of sensible length
      const title = await page.title();
      expect(title.length, `${path} title`).toBeGreaterThan(10);
      expect(title.length, `${path} title`).toBeLessThanOrEqual(70);
      const description = (await head.locator('meta[name="description"]').getAttribute("content")) ?? "";
      expect(description.length, `${path} description`).toBeGreaterThanOrEqual(70);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(200);
      // its own canonical URL
      const canonical = await head.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).pathname.replace(/\/$/, ""), `${path} canonical`).toBe(path.replace(/\/$/, ""));
      // share cards with an image
      await expect(head.locator('meta[property="og:image"]'), `${path} og:image`).not.toHaveCount(0);
      await expect(head.locator('meta[name="twitter:image"]'), `${path} twitter:image`).not.toHaveCount(0);
      await expect(head.locator('meta[property="og:title"]'), `${path} og:title`).toHaveCount(1);
      // one h1, and every image described (alt="" marks decoration)
      await expect(page.locator("h1"), `${path} h1`).toHaveCount(1);
      await expect(page.locator("img:not([alt])"), `${path} img alt`).toHaveCount(0);
      // structured data that parses
      for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(JSON.parse(json)["@context"], `${path} JSON-LD`).toBe("https://schema.org");
      }
    });
  }
});
