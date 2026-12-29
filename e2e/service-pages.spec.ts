import { expect, test } from "@playwright/test";

const PAGES = [
  { slug: "website-ui-ux-design", h1: "Website UI/UX Design" },
  { slug: "brand-identity-design", h1: "Brand Identity Design" },
  { slug: "website-development", h1: "Website Development" },
  { slug: "seo", h1: "SEO & AEO" },
  { slug: "ecommerce-development", h1: "E-commerce Website" },
  { slug: "ai-automation", h1: "AI Automation" },
];

test.describe("Service pages", () => {
  for (const page of PAGES) {
    test(`${page.slug} shows its heading and does not scroll sideways on a phone`, async ({ page: tab }) => {
      await tab.goto(`/services/${page.slug}`);
      await expect(tab.getByRole("heading", { level: 1 })).toContainText(page.h1);
      // the artboard's own banner with the services overview's moving light, under Services in the breadcrumb,
      // with Services marked in the menu
      await expect(tab.locator(".n-sh .p-light")).toHaveCount(1);
      await expect(tab.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Services");
      await expect(tab.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "true");
      await tab.setViewportSize({ width: 390, height: 844 });
      expect(await tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    });
  }

  test("opens one question at a time, and lets the open one close", async ({ page }) => {
    await page.goto("/services/seo");
    const questions = page.locator(".n-fq button[data-tt]");
    const first = questions.nth(0);
    const second = questions.nth(1);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator('[data-to="sq:1"]')).not.toHaveAttribute("data-off");
    await expect(page.locator('[data-to="sq:0"]')).toHaveAttribute("data-off");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "false");
  });

  test("answers the SEO & AEO questions from the header menu, and publishes them as FAQ data", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("button", { name: "Services" }).first().click();
    const menuLink = page.locator("#g-mm").getByRole("link", { name: "SEO & AEO", exact: true });
    await expect(menuLink).toHaveAttribute("href", "/services/seo");
    // AEO is part of this page now: no separate item in the menu or the footer
    await expect(page.locator("#g-mm").getByRole("link", { name: /Answer Engine/ })).toHaveCount(0);
    await expect(page.locator("footer").getByRole("link", { name: /Answer Engine/ })).toHaveCount(0);
    await menuLink.click();
    await expect(page).toHaveURL(/\/services\/seo$/);
    await expect(page).toHaveTitle("SEO & AEO Services: Rank On Google & AI · Naxified");
    const questions = page.locator(".n-fq button[data-tt]");
    await expect(questions).toHaveCount(10);
    const difference = page.getByRole("button", { name: "What is the difference between SEO and AEO?" });
    await difference.click();
    await expect(difference).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator('[data-to="sq:1"]')).toContainText("AEO builds on SEO.");
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    const faq = graph["@graph"].find((thing: { "@type": string }) => thing["@type"] === "FAQPage");
    expect(faq.mainEntity).toHaveLength(10);
    expect(faq.mainEntity[1].name).toBe("What is the difference between SEO and AEO?");
  });

  test("switches the SEO, AEO or both plans with its tabs and the arrow keys", async ({ page }) => {
    await page.goto("/services/seo");
    const picker = page.locator(".sp");
    const tabs = picker.getByRole("tablist", { name: "SEO, AEO or both" }).getByRole("tab");
    await expect(tabs).toHaveCount(3);
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".sp-tabs .op")).toHaveText(["+", "="]);

    await page.locator("#sp-tab-aeo").click();
    await expect(page.locator("#sp-tab-aeo")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#sp-tab-seo")).toHaveAttribute("aria-selected", "false");
    const aeo = page.locator("#sp-pn-aeo");
    await expect(aeo).toBeVisible();
    await expect(aeo.getByRole("heading", { level: 3 })).toHaveText("Named In AI Answers.");
    await expect(aeo.getByRole("link", { name: /Ask For Your AI Visibility Check/ })).toHaveAttribute("href", "/contact?service=seo");
    await expect(page.locator("#sp-pn-seo")).toBeHidden();
    // the visitor's pick stops the play
    await expect(picker).toHaveAttribute("data-picked", "true");

    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#sp-tab-both")).toBeFocused();
    await expect(page.locator("#sp-pn-both")).toBeVisible();
    await expect(page.locator("#sp-pn-both .sp-covers li")).toHaveText(["Google Search", "Google Maps", "AI Answers"]);
    await page.keyboard.press("Home");
    await expect(page.locator("#sp-tab-seo")).toBeFocused();
    await expect(page.locator("#sp-pn-seo").getByRole("heading", { level: 3 })).toHaveText("Found On Google.");
  });

  test("plays the plans on their own while on screen, and waits off it", async ({ page }) => {
    await page.goto("/services/seo");
    const picker = page.locator(".sp");
    await expect(picker).toHaveClass(/\blive\b/);
    await expect(picker).not.toHaveClass(/\brun\b/);
    await page.mouse.move(2, 2);
    await picker.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(picker).toHaveClass(/\brun\b/);
    // the example business climbs to first and is marked No. 1
    const first = page.locator("#sp-pn-seo .sm-list .me");
    await expect.poll(() => first.locator(".up").evaluate((el) => getComputedStyle(el).opacity), { timeout: 8000 }).toBe("1");
    await expect.poll(() => first.evaluate((el) => getComputedStyle(el).transform), { timeout: 8000 }).toBe("none");
    // when the line under SEO is full, AEO follows on its own, and its answer names the business
    await expect(page.locator("#sp-tab-aeo")).toHaveAttribute("aria-selected", "true", { timeout: 12_000 });
    await expect(page.locator("#sp-pn-aeo")).toBeVisible();
    const name = page.locator("#sp-pn-aeo .am-txt .nm");
    await expect.poll(() => name.evaluate((el) => getComputedStyle(el.parentElement!).opacity), { timeout: 8000 }).toBe("1");
    await expect(page.locator("#sp-pn-aeo .am-txt")).toContainText("Kordal Plumbing.");
    // off screen it waits
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(picker).not.toHaveClass(/\brun\b/);
  });

  test("shows every plan without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/services/seo");
    await expect(page.locator(".sp-tabs")).toBeHidden();
    for (const id of ["seo", "aeo", "both"]) await expect(page.locator(`#sp-pn-${id}`)).toBeVisible();
    await context.close();
  });

  test("shows the SEO & AEO page whole without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/seo");
    for (const part of [".sp-pn.on .sm-list .up", ".sp-pn.on .sm-org", ".s6-wf .ai .lo", ".s6-pm .sl", ".s6-rp .q4 img"]) {
      await page.locator(part).first().scrollIntoViewIfNeeded();
      expect(
        await page
          .locator(part)
          .first()
          .evaluate((el) => getComputedStyle(el).animationName),
      ).toBe("none");
      await expect(page.locator(part).first()).toBeVisible();
    }
    // the plan picker does not play: its examples stand finished, and its tabs still switch them
    await expect(page.locator(".sp")).not.toHaveClass(/\blive\b/);
    await page.locator("#sp-tab-both").click();
    const chip = page.locator("#sp-pn-both .sp-covers li").last();
    await expect(chip).toBeVisible();
    expect(await chip.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    await expect(page.locator("#sp-pn-both .am-txt .nm")).toBeVisible();
    await context.close();
  });

  test("raises the four SEO steps onto their stairs in order, ending exactly as drawn", async ({ page }) => {
    await page.goto("/services/seo");
    const steps = page.locator(".s6-sc");
    const cards = steps.locator(":scope > ol > li");
    await expect(cards).toHaveCount(4);
    await expect(cards).toHaveText([/Audit/, /Fix/, /Build/, /Report/]);
    // waiting below the screen: every card held on its first frame, still under the floor
    await expect(steps.locator(":scope > ol")).not.toHaveClass(/\bin\b/);
    expect(await cards.nth(3).evaluate((el) => getComputedStyle(el).animationPlayState)).toBe("paused");
    await steps.locator(":scope > ol").scrollIntoViewIfNeeded();
    await expect(steps.locator(":scope > ol")).toHaveClass(/\bin\b/);
    // 01 rises first and 04 last
    const delays = await cards.evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).animationDelay)));
    expect(delays).toEqual([...delays].sort((a, b) => a - b));
    expect(delays[3]).toBeGreaterThan(delays[0]!);
    // once played, every card, number, logo, approval and span stands where the canvas draws it (04 is drawn at 0.9)
    await page.waitForFunction(
      () =>
        document
          .querySelector(".s6-sc")!
          .getAnimations({ subtree: true })
          .every((animation) => animation.playState === "finished"),
      undefined,
      { timeout: 8000 },
    );
    const rest = await steps.evaluate((root) =>
      [...root.querySelectorAll<HTMLElement>("ol > li, ol > li .nb, ol > li .us i, ol > li .gt, .bk span")].map((el) => {
        const style = getComputedStyle(el);
        return `${Number(style.opacity) >= 0.9} ${style.translate} ${style.scale} ${style.clipPath}`;
      }),
    );
    expect(new Set(rest)).toEqual(new Set(["true none none none"]));
    // the staircase rises from Audit to Report
    const heights = await cards.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
    expect(heights).toEqual([...heights].sort((a, b) => a - b));
  });

  test("runs the SEO steps' monthly loop, counting the months", async ({ page }) => {
    await page.goto("/services/seo");
    const steps = page.locator(".s6-sc");
    await expect(steps).toHaveClass(/\blive\b/);
    await steps.locator(".c4").scrollIntoViewIfNeeded();
    // the year starts at month 1, with no report in yet
    await expect(steps).toHaveAttribute("data-step", "0");
    // the month's bar fills and the next month begins
    await expect
      .poll(
        () =>
          steps
            .locator(".mo .pp i")
            .first()
            .evaluate((el) => getComputedStyle(el, "::after").scale),
        { timeout: 8000 },
      )
      .toBe("1");
    await expect(steps).toHaveAttribute("data-step", "1", { timeout: 8000 });
    await expect(steps.locator(".mo .pp i").nth(5)).toBeVisible();
    expect(
      await steps
        .locator(".mo .pp i")
        .nth(5)
        .evaluate((el) => getComputedStyle(el, "::after").scale),
    ).toBe("1 0");
  });

  test("shows the four SEO steps whole without motion: month 12, every bar lit, no light", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/seo");
    const steps = page.locator(".s6-sc");
    await steps.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(steps).not.toHaveClass(/\blive\b/);
    for (const part of [":scope > ol > li", ".nb", ".us i", ".gt svg", ".ad li", ".mo .pp i", ".bk span"]) {
      expect(
        await steps
          .locator(part)
          .last()
          .evaluate((el) => getComputedStyle(el).animationName),
      ).toBe("none");
      await expect(steps.locator(part).last()).toBeVisible();
    }
    // the counter rests on 12 (its strip moved up eleven months) and every bar is lit
    expect(
      await steps
        .locator(".mo b i")
        .first()
        .evaluate((el) => getComputedStyle(el).translate),
    ).toBe("0px -220px");
    const bars = await steps.locator(".mo .pp i").evaluateAll((els) => els.map((el) => getComputedStyle(el, "::after").scale));
    expect(new Set(bars)).toEqual(new Set(["1"]));
    await expect(steps.locator(".bk .lt")).toHaveCount(0);
    await context.close();
  });

  test("writes the promises in, signs and stamps them, and crosses out what nobody can promise, ending as drawn", async ({ page }) => {
    await page.goto("/services/seo");
    const promises = page.locator(".s6-pm .ys ul");
    const claims = page.locator(".s6-pm .no ul");
    await expect(promises).not.toHaveClass(/\bin\b/);
    await promises.evaluate((list) => list.scrollIntoView({ block: "center" }));
    await expect(promises).toHaveClass(/\bin\b/);
    await expect(claims).toHaveClass(/\bin\b/);
    await expect(promises.locator("li")).toHaveCount(6);
    await expect(promises.locator("li").first()).toHaveText("A clear priority list before any work starts.");
    await expect(claims.locator("s")).toHaveText([
      "First place on Google.",
      "Results in the first week.",
      "A set number of new customers.",
      "A guaranteed mention in AI answers.",
      "Rankings that never change.",
    ]);
    const card = page.locator(".s6-pm .ys");
    await expect(card.locator(".sg")).toContainText("Signed, Naxified");
    await expect(card.locator(".sg")).toContainText("Every month");
    // while the promises are written, the seal waits to come down
    expect(await card.locator(".sl").evaluate((seal) => seal.getAnimations().map((animation) => (animation as CSSAnimation).animationName))).toEqual([
      "s6p-stamp",
    ]);
    // it ends as drawn: the last truth up, every claim struck through, the seal at the canvas's tilt with its ring
    // still turning, and nothing else moving
    await expect
      .poll(
        () =>
          claims
            .locator("li span:not(.was)")
            .last()
            .evaluate((span) => getComputedStyle(span).opacity),
        { timeout: 9000 },
      )
      .toBe("1");
    await expect
      .poll(
        () =>
          page
            .locator(".s6-pm")
            .evaluate(
              (cards) =>
                [...cards.querySelectorAll("ul, .sl, .sg")]
                  .flatMap((part) => part.getAnimations({ subtree: true }))
                  .filter((animation) => !(animation.effect as KeyframeEffect).target?.matches(".rg")).length,
            ),
        { timeout: 9000 },
      )
      .toBe(0);
    const seal = await card.locator(".sl").evaluate((el) => ({ opacity: getComputedStyle(el).opacity, transform: getComputedStyle(el).transform }));
    expect(seal.opacity).toBe("0.88");
    const [a, b] = seal.transform
      .replace(/^matrix\(|\)$/g, "")
      .split(",")
      .map(Number);
    expect((Math.atan2(b!, a!) * 180) / Math.PI).toBeCloseTo(-14, 1);
    expect(await card.locator(".sl .rg").evaluate((ring) => ring.getAnimations().length)).toBe(1);
    expect(await card.locator(".sig").evaluate((sig) => sig.getAnimations({ subtree: true }).length)).toBe(0);
    for (const strike of await claims.locator("s").all()) {
      expect(await strike.evaluate((s) => getComputedStyle(s).backgroundSize)).toBe("100% 2px");
    }
    expect(
      await claims
        .locator(".was")
        .first()
        .evaluate((tick) => getComputedStyle(tick).opacity),
    ).toBe("0");
  });

  test("shows the promises signed, stamped and crossed out without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/seo");
    const cards = page.locator(".s6-pm");
    await cards.locator(".ys ul").evaluate((list) => list.scrollIntoView({ block: "center" }));
    await expect(cards.locator(".ys ul")).toHaveClass(/\bin\b/);
    expect(await cards.evaluate((el) => [...el.querySelectorAll("ul, .sl, .sg")].flatMap((part) => part.getAnimations({ subtree: true })).length)).toBe(0);
    for (const part of [".ys li", ".no li span:not(.was)", ".sg", ".sl"]) {
      for (const el of await cards.locator(part).all()) await expect(el).toBeVisible();
    }
    expect(await cards.locator(".sl").evaluate((seal) => getComputedStyle(seal).opacity)).toBe("0.88");
    expect(
      await cards
        .locator(".no s")
        .first()
        .evaluate((s) => getComputedStyle(s).backgroundSize),
    ).toBe("100% 2px");
    await context.close();
  });

  test("lays the SEO layers from the base up as the page scrolls, then lights the two results", async ({ page }) => {
    await page.goto("/services/seo");
    const run = page.locator(".ly-run");
    await expect(run).toHaveClass(/\blive\b/);
    const stage = page.locator(".ly-run .ly");
    const { top, height } = await run.evaluate((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, height: el.getBoundingClientRect().height }));
    const { stickyTop, pinHeight } = await stage.evaluate((el) => ({
      stickyTop: parseFloat(getComputedStyle(el).top),
      pinHeight: el.getBoundingClientRect().height,
    }));
    const laid = () =>
      page.locator(".ly-l.laid").evaluateAll((layers) =>
        layers
          .map((layer) => (layer as HTMLElement).dataset.l)
          .sort()
          .join(","),
      );
    const open = () => page.locator('.ly-tabs button[aria-pressed="true"]').getAttribute("data-l");
    // nothing laid yet over the empty plot
    expect(await laid()).toBe("");
    for (const [share, layers, tab, built] of [
      [0.2, "0", "0", false],
      [0.45, "0,1", "1", false],
      [0.95, "0,1,2", "2", true],
    ] as const) {
      await page.evaluate((y) => window.scrollTo(0, y), top - stickyTop + (height - pinHeight) * share);
      await expect.poll(laid).toBe(layers);
      await expect.poll(open).toBe(tab);
      if (built) await expect(run).toHaveClass(/\bbuilt\b/);
      else await expect(run).not.toHaveClass(/\bbuilt\b/);
    }
    // pinned: the stack stays on screen while it is built, the open layer's details beside it
    const pinTop = await stage.evaluate((el) => el.getBoundingClientRect().top);
    expect(pinTop).toBeGreaterThan(0);
    expect(pinTop).toBeLessThan(400);
    await expect(page.locator(".ly-l.on .dt")).toBeVisible();
    await expect(page.locator(".ly-l.on h3")).toHaveText("Authority And Local");
    // the two results settle fully lit
    await expect
      .poll(
        () =>
          page
            .locator(".ly-oc li")
            .last()
            .evaluate((li) => getComputedStyle(li).opacity),
        { timeout: 6000 },
      )
      .toBe("1");
  });

  test("jumps to a SEO layer from its tab", async ({ page }) => {
    await page.goto("/services/seo");
    const run = page.locator(".ly-run");
    await expect(run).toHaveClass(/\blive\b/);
    await run.scrollIntoViewIfNeeded();
    const laid = page.locator(".ly-l.laid");
    await page.getByRole("button", { name: "03 Authority And Local" }).click();
    await expect(laid).toHaveCount(3);
    await expect(page.getByRole("button", { name: "03 Authority And Local" })).toHaveAttribute("aria-pressed", "true");
    await expect(run).toHaveClass(/\bbuilt\b/);
    await page.getByRole("button", { name: "01 Technical" }).click();
    await expect(laid).toHaveCount(1);
    await expect(page.getByRole("button", { name: "01 Technical" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".ly-l.on h3")).toHaveText("Technical");
    await expect(run).not.toHaveClass(/\bbuilt\b/);
  });

  test("stands the three SEO layers complete without motion, the base at the bottom", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/seo");
    const run = page.locator(".ly-run");
    await run.scrollIntoViewIfNeeded();
    await expect(run).not.toHaveClass(/\blive\b/);
    await expect(page.locator(".ly-tabs")).toBeHidden();
    const layers = page.locator(".ly-l");
    await expect(layers.locator("h3")).toHaveText(["Authority And Local", "Content", "Technical"]);
    for (const part of [".ly-l .ck li", ".ly-l .wc", ".ly-l .cw li", ".ly-oc li"]) {
      for (const el of await page.locator(part).all()) await expect(el).toBeVisible();
    }
    expect(await layers.first().evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    // stacked from the top layer down to the base
    const tops = await layers.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    expect(tops[0]).toBeLessThan(tops[1]!);
    expect(tops[1]).toBeLessThan(tops[2]!);
    await context.close();
  });

  const REPORT_QUESTIONS = [
    "Where Do We Rank?",
    "Are More People Finding Us?",
    "Did It Bring Inquiries?",
    "Do AI Tools Name Us?",
    "What Did You Do This Month?",
    "What Comes Next?",
  ];

  test("writes the monthly report as each tool's data arrives, ending with all six answers", async ({ page }) => {
    await page.goto("/services/seo");
    const report = page.locator(".s6-rp");
    await expect(report).toHaveClass(/\barmed\b/);
    await expect(report).not.toHaveClass(/\brun\b/);
    await report.locator(".qs").scrollIntoViewIfNeeded();
    await expect(report).toHaveClass(/\brun\b/);
    // side by side, one wire for each tool and question it answers
    await expect(report.locator(".s6r-w g")).toHaveCount(7);
    const rows = report.locator("ol > li");
    await expect(rows.locator("b")).toHaveText(REPORT_QUESTIONS);
    await expect(rows.first().locator("> span")).toHaveText("Positions for the searches that matter to you, and how they moved.");
    // the last answer's last word and the stamp settle fully drawn
    const opacity = (element: HTMLElement | SVGElement) => getComputedStyle(element).opacity;
    await expect.poll(() => rows.last().locator(".wd").last().evaluate(opacity), { timeout: 15_000 }).toBe("1");
    await expect.poll(() => report.locator(".s6r-st").evaluate(opacity), { timeout: 5000 }).toBe("1");
    await expect(report.locator(".s6r-st")).toHaveText("No Jargon");
    // the raw figures were only the data on its way: none is left showing
    for (const figure of await report.locator(".rw").all()) expect(await figure.evaluate(opacity)).toBe("0");
    for (const word of await report.locator(".wd").all()) expect(await word.evaluate(opacity)).toBe("1");
  });

  test("shows the monthly report whole without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/seo");
    const report = page.locator(".s6-rp");
    await report.locator(".qs").scrollIntoViewIfNeeded();
    await expect(report.locator("ol > li b")).toHaveText(REPORT_QUESTIONS);
    await expect(report).not.toHaveClass(/\barmed\b/);
    await expect(report.locator(".s6r-w")).toHaveCount(0);
    await expect(report.locator("ol > li").last().locator("> span")).toBeVisible();
    await expect(report.locator(".s6r-st")).toBeVisible();
    expect(
      await report
        .locator(".rw")
        .first()
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("0");
    await context.close();
  });

  test("answers the AI Automation questions one at a time, from the footer's link", async ({ page }) => {
    await page.goto("/services");
    await page.locator("footer").getByRole("link", { name: "AI Automation" }).click();
    await expect(page).toHaveURL(/\/services\/ai-automation$/);
    const questions = page.locator(".n-fq button[data-tt]");
    await expect(questions).toHaveCount(11);
    const brain = page.getByRole("button", { name: "What is the business brain?" });
    await brain.click();
    await expect(brain).toHaveAttribute("aria-expanded", "true");
    await expect(questions.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator('[data-to="sq:3"]')).toBeVisible();
    await expect(page.locator('[data-to="sq:3"]')).toContainText("everything your assistant knows");
    await expect(page.locator('[data-to="sq:0"]')).toHaveAttribute("data-off");
    await brain.click();
    await expect(brain).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator('[data-to="sq:3"]')).toHaveAttribute("data-off");
  });

  test("keeps the brand signs grid still, with no light passing or following the pointer", async ({ page }) => {
    // the passing light and the pointer light are both off (client, 12 Dec)
    await page.goto("/services/brand-identity-design");
    const grid = page.locator(".k3-sg");
    await grid.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(grid).not.toHaveClass(/\blit\b/);
    await grid.locator("li").nth(4).hover();
    await page.waitForTimeout(300);
    await expect(grid).not.toHaveClass(/\blit\b/);
  });

  test("draws the brand on the design desk on its own, part by part", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const desk = page.locator(".k3-desk");
    await expect(desk).toHaveClass(/\blive\b/);
    const steps = desk.locator(".dk-steps > li");
    await expect(steps).toHaveCount(8);
    await expect(steps.nth(0)).toHaveClass(/\bcur\b/);
    // it waits until it is on screen, then moves on by itself
    await page.waitForTimeout(1500);
    await expect(steps.nth(0)).toHaveClass(/\bcur\b/);
    await desk.locator(".dk-mat").scrollIntoViewIfNeeded();
    await expect(steps.nth(1)).toHaveClass(/\bcur\b/, { timeout: 8000 });
    await expect(steps.nth(0)).toHaveClass(/\bdone\b/);
  });

  test("shows the finished brand sheet and every part without motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/services/brand-identity-design");
    const desk = page.locator(".k3-desk");
    await expect(desk).not.toHaveClass(/\blive\b/);
    for (const title of ["Brand Strategy", "Logo Suite", "Launch Files"]) {
      await expect(desk.getByRole("heading", { level: 3, name: title })).toBeVisible();
    }
    await context.close();
  });

  // the scroll-driven pile is gone (client, 15 Dec: "paltu"): the cards push up one after another as they come into view
  test("brings the related services in one after another as they scroll in, like the services overview", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const row = page.locator(".n-rel");
    await expect(row).toHaveAttribute("data-reveal-stagger", "");
    expect(await row.evaluate((el) => el.style.getPropertyValue("--s"))).toBe("");
    await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const cards = row.locator(".n-rl");
    await expect.poll(() => cards.evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === "1"))).toBe(true);
  });

  test("does not scroll sideways on a phone while the cards gather", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services/brand-identity-design");
    for (const grid of [".k3-us", ".k3-hw", ".n-rel"]) {
      const top = await page.locator(grid).evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
      await page.evaluate((y) => window.scrollTo(0, y - 700), top);
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    }
  });

  test("turns the brand guidelines book page by page as the page scrolls", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const run = page.locator(".gd-run");
    await expect(run).toHaveClass(/\blive\b/);
    const { top, height } = await run.evaluate((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, height: el.getBoundingClientRect().height }));
    const open = () => page.locator('[data-tt^="bk:"][aria-pressed="true"]').getAttribute("data-tt");
    for (const [share, tab] of [
      [0.1, "bk:0"],
      [0.4, "bk:1"],
      [0.65, "bk:2"],
      [0.9, "bk:3"],
    ] as const) {
      await page.evaluate((y) => window.scrollTo(0, y), top - 160 + (height - 628) * share);
      await expect.poll(open).toBe(tab);
    }
    // pinned: the book stays on screen while its pages turn
    const pinTop = await page.locator(".gd-run .st-pin").evaluate((el) => el.getBoundingClientRect().top);
    expect(pinTop).toBeGreaterThan(0);
    expect(pinTop).toBeLessThan(400);
  });

  test("loads the brand kit folder by folder once it scrolls into view", async ({ page }) => {
    await page.goto("/services/brand-identity-design");
    const kit = page.locator(".k3-kt");
    await expect(kit).not.toHaveClass(/\bin\b/);
    await kit.scrollIntoViewIfNeeded();
    await expect(kit).toHaveClass(/\bin\b/);
    await expect
      .poll(
        () =>
          kit
            .locator(".fd")
            .last()
            .evaluate((el) => getComputedStyle(el).opacity),
        { timeout: 5000 },
      )
      .toBe("1");
  });

  test("opens a design decision with its column widening smoothly", async ({ page }) => {
    await page.goto("/services/website-ui-ux-design");
    const acc = page.locator(".n-acc");
    await acc.scrollIntoViewIfNeeded();
    await expect(acc).toHaveClass(/\bin\b/);
    const columns = acc.locator(".ac");
    await columns.nth(2).locator(".hb").click();
    await expect(columns.nth(2)).toHaveClass(/\bon\b/);
    // part way through, the column is still widening
    const early = await columns.nth(2).evaluate((el) => el.getBoundingClientRect().width);
    await expect.poll(() => columns.nth(2).evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(early + 100);
    await expect.poll(() => columns.nth(0).evaluate((el) => Math.round(el.getBoundingClientRect().width))).toBe(140);
  });

  test("stacks the four steps, each card sliding over the one before and stamping its approval", async ({ page }) => {
    await page.goto("/services/website-ui-ux-design");
    const stack = page.locator(".n-pd2.stk");
    await expect(stack).toHaveClass(/\blive\b/);
    const cards = stack.locator(".cd");
    await expect(cards).toHaveCount(4);
    const top = await stack.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo(0, y + 900), top);
    // the first card is pinned near the top and covered by the next
    await expect.poll(() => cards.nth(0).evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(100);
    await expect.poll(() => cards.nth(0).evaluate((el) => Number(el.style.getPropertyValue("--cover")))).toBeGreaterThan(0.5);
    await expect(cards.nth(0)).toHaveClass(/\bin\b/);
    await expect(cards.nth(1)).toHaveClass(/\bin\b/);
  });

  test("plays the Figma board on its own, page by page", async ({ page }) => {
    await page.goto("/services/website-ui-ux-design");
    const board = page.locator(".fg-run");
    await expect(board).toHaveClass(/\blive\b/);
    await expect(board.locator(".fg-pages > li")).toHaveCount(8);
    await board.locator(".fg-win").scrollIntoViewIfNeeded();
    await expect(board).toHaveAttribute("data-step", "0");
    await expect(board).toHaveAttribute("data-step", "1", { timeout: 8000 });
    await expect(board.locator(".fg-pages > li").nth(1)).toHaveClass(/\bcur\b/);
    await expect(board.locator(".fg-cap > li.cur")).toContainText("Twelve-Column Grid");
  });

  test("builds the Kordal site in the code editor on its own, step by step", async ({ page }) => {
    await page.goto("/services/website-development");
    const run = page.locator(".cb-run");
    await expect(run).toHaveClass(/\blive\b/);
    await run.locator(".cb-win").scrollIntoViewIfNeeded();
    await expect(run).toHaveAttribute("data-step", "0");
    await expect(run).toHaveAttribute("data-step", "1", { timeout: 8000 });
    await expect(run.locator(".cb-cap > li.cur")).toContainText("The Page Frame");
  });

  test("turns the development platforms with the scroll", async ({ page }) => {
    await page.goto("/services/website-development");
    const run = page.locator(".pv-run");
    await expect(run).toHaveClass(/\blive\b/);
    const { top, height } = await run.evaluate((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, height: el.getBoundingClientRect().height }));
    const pin = await run.locator(".st-pin").evaluate((el) => el.getBoundingClientRect().height);
    const open = () => page.locator('[data-tt^="pv:"][aria-pressed="true"]').getAttribute("data-tt");
    await page.evaluate((y) => window.scrollTo(0, y), top - 200 + (height - pin) * 0.05);
    await expect.poll(open).toBe("pv:0");
    await page.evaluate((y) => window.scrollTo(0, y), top - 200 + (height - pin) * 0.95);
    await expect.poll(open).toBe("pv:5");
  });

  test("plays the integrations hub on its own, tool by tool", async ({ page }) => {
    await page.goto("/services/website-development");
    const run = page.locator(".wh-run");
    await expect(run).toHaveClass(/\blive\b/);
    await expect(run.locator(".wh-list > li")).toHaveCount(5);
    await run.locator(".wh-stage").scrollIntoViewIfNeeded();
    await expect(run).toHaveAttribute("data-step", "0");
    await expect(run.locator(".wh-tool.on")).toContainText("HubSpot", { timeout: 6000 });
    await expect(run).toHaveAttribute("data-step", "1", { timeout: 6000 });
    await expect(run.locator(".wh-list > li.cur")).toContainText("GoHighLevel");
  });

  test("plays Built In The Open as a multi-step panel, ticking each step", async ({ page }) => {
    await page.goto("/services/website-development");
    const run = page.locator(".ms-run");
    await expect(run).toHaveClass(/\blive\b/);
    await run.locator(".ms-card").scrollIntoViewIfNeeded();
    await expect(run).toHaveAttribute("data-step", "0");
    await expect(run.locator(".ms-p.p0")).toBeVisible();
    await expect(run).toHaveAttribute("data-step", "1", { timeout: 8000 });
    await expect(run.locator(".ms-bar > li").first()).toHaveClass(/\bdone\b/);
    await expect(run.locator(".ms-p.p1")).toBeVisible();
  });

  test("runs the launch checks one by one and counts them", async ({ page }) => {
    await page.goto("/services/website-development");
    const run = page.locator(".ck-run");
    await expect(run).toHaveClass(/\blive\b/);
    await expect(run.locator(".ck-grid > li")).toHaveCount(8);
    await run.locator(".ck-wrap").scrollIntoViewIfNeeded();
    await expect(run).toHaveAttribute("data-step", "0");
    await expect(run).toHaveAttribute("data-step", "2", { timeout: 8000 });
    await expect(run.locator(".ck-grid > li.done")).toHaveCount(2);
    await expect(run.locator(".ck-meter .dg2")).toHaveCSS("opacity", "1");
  });

  test("hands the accounts over one by one and feeds in aftercare requests", async ({ page }) => {
    await page.goto("/services/website-development");
    const handover = page.locator(".af-ho");
    const care = page.locator(".af-cr");
    await expect(handover).toHaveClass(/\blive\b/);
    await handover.locator(".af-rows").scrollIntoViewIfNeeded();
    await expect(handover).toHaveAttribute("data-step", "2", { timeout: 8000 });
    await expect(handover.locator(".af-rows > li.done")).toHaveCount(2);
    // the feed has moved on from its first request (it keeps playing, so on a slow machine it may be further on)
    await expect.poll(async () => Number(await care.getAttribute("data-step")), { timeout: 8000 }).toBeGreaterThanOrEqual(1);
    await expect(page.locator(".af-cta")).toHaveAttribute("href", "/contact?service=development");
  });

  test("stacks the store-build stages, marking each covered one Done", async ({ page }) => {
    await page.goto("/services/ecommerce-development");
    const stack = page.locator(".sk-stack");
    await expect(stack).toHaveClass(/\blive\b/);
    const cards = stack.locator(".cd");
    await expect(cards).toHaveCount(4);
    const top = await stack.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo(0, y), top + 900);
    await expect.poll(() => cards.nth(0).evaluate((el) => Number(el.style.getPropertyValue("--cover")))).toBeGreaterThan(0.5);
    await expect(cards.nth(1)).toHaveClass(/\bin\b/);
  });

  test("switches the platform panel on the development page", async ({ page }) => {
    await page.goto("/services/website-development");
    const tab = page.locator('[data-tt="pv:2"]').first();
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('[data-to="pv:2"]')).not.toHaveAttribute("data-off");
    await expect(page.locator('[data-to="pv:0"]')).toHaveAttribute("data-off");
  });

  test("sends the old AEO address to SEO & AEO for good", async ({ page, request }) => {
    const response = await request.get("/services/answer-engine-optimization", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toMatch(/\/services\/seo$/);
    await page.goto("/services/answer-engine-optimization");
    await expect(page).toHaveURL(/\/services\/seo$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("SEO & AEO");
  });

  test("answers 404 for a service page that is not built yet", async ({ page }) => {
    const response = await page.goto("/services/no-such-service");
    expect(response?.status()).toBe(404);
  });
});
