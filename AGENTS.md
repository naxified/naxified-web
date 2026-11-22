<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- `next dev` writes its own "This is NOT the Next.js you know" block at the top of this file.
     Leave it there and commit it. Read node_modules/next/dist/docs/ before using an API you are unsure of. -->

## Commands

```bash
pnpm dev            # http://localhost:3000
pnpm lint           # also enforces no-console and the zod import rule
pnpm typecheck      # next typegen + tsc --noEmit
pnpm build          # standalone output, the Dockerfile ships it
pnpm format         # prettier --write .
pnpm test           # vitest, pure logic only
pnpm test:e2e       # playwright against a running build (E2E_BASE_URL, default :3200)
```

## Project rules

- **The site is built from the Naxified design canvas.** Every page matches its artboard. When the design and the code disagree, the design wins.
- `app/` holds only `page.tsx`, `layout.tsx`, `error.tsx`, `not-found.tsx` and metadata routes (`sitemap.ts`, `robots.ts`, `manifest.ts`). Page sections live in `src/components/modules/<Page>/<Section>/`, parts shared by several pages in `src/components/shared/`.
- **Server Components by default.** A section becomes `"use client"` only for the part that holds state (menus, tabs, carousels, accordions). Keep the client part as small as possible: the rest stays server-rendered HTML with no JavaScript.
- **Data that repeats or that editors will change lives in `src/content/`** (FAQ, reviews, video reviews, service tabs, contact details in `site.ts`), typed. These files are what Sanity will replace, so their shape is the future schema. One-off section copy stays in the section's markup until it moves to Sanity.
- **Sanity is the CMS** (project `bvprc5dk`, dataset `production`, Studio in the separate `studio-nexified` repo). Read it only through `sanityFetch` in `src/sanity/client.ts` (tagged, cached, never throws) and map documents in `src/sanity/mappers.ts`, dropping anything incomplete. Every loader falls back to the matching `src/content/` data, so the site renders even with an empty dataset. Publishing calls `/api/revalidate` through the Sanity webhook.
- **Contact details and profile links come from `SITE` in `src/content/site.ts`**, never a hard-coded phone number or URL.
- **Images are WebP static imports from `src/assets/`** (client rule): convert every JPG or PNG to WebP before adding it, at its full resolution and high quality (photos quality 90, logos and transparent PNGs lossless; the `sharp` that Next ships does it). SVG stays SVG. `src/lib/assets.test.ts` fails on anything else. Render them with `next/image` (hashed, immutable, served as WebP at quality 85, the only value in `images.qualities`; AVIF is off because its first encode of a long screenshot took seconds, and the deploy warms the image cache with `scripts/warm-images.sh`, which asks for each image at two widths only, two at a time, under its own user agent: an earlier version fetched every width on every deploy and sent some 38,000 requests to the server in a day; `deviceSizes` stops at 1920 for the same reason), always with a `sizes` that matches the rendered width, or the browser downloads the 2x of the original file. `public/` only holds files a URL must reach directly: CSS backgrounds (WebP, with an `image-set` fallback where one exists) and logos linked from structured data. The share images (`app/opengraph-image.jpg`, `twitter-image.jpg`) stay JPG, because social networks do not all read WebP.
- **Pages built so far: Home (`/`), the services overview (`/services`), About (`/about`), the service pages (`/services/[slug]`, from `SERVICE_PAGES` in `src/content/services/pages.ts`: website design, brand identity, development, SEO and e-commerce; their sections are converted from the artboards into `src/components/modules/Service/`, whose toggles `ServiceToggles` drives through data attributes; each keeps its artboard's own banner (`.n-sh`), with only the overview banner's moving light, `HeroLight`, added (client request); any other slug is a 404), Reviews (`/reviews`, its reviews in `src/content/reviews/`), Contact (`/contact`, whose form posts to `/api/contact`, which emails the studio through Resend when `RESEND_API_KEY` is set and otherwise answers 503 so the form offers WhatsApp), Projects (`/projects`) and the case studies (`/projects/[slug]`, from `CASE_STUDIES` in `src/content/projects/caseStudies.ts`, one per project, GPA's inline and the rest in `src/content/projects/case-studies/`; any other slug is a 404).** The inner pages share one banner, `PageHero` in `src/components/shared/PageHero/`, whose rules each page carries in its own stylesheet. Each page loads the Home stylesheet first (header, footer, FAQ, tokens, the client's site-wide changes) and then its own `src/styles/<page>/` (the canvas rules its own sections use, minus what Home already has, plus its responsive layer).
- **The Home artboard is desktop only (1440px); the smaller layouts are ours.** They live in `src/styles/home/08-responsive.css` at 1360 (fluid column), 1180 (menu sheet, stacked showcase), 1023 (tablet) and 640 (phone). Never change how 1440 looks from there: check it against the artboard after any edit. `e2e/responsive.spec.ts` fails on any sideways scroll.
- **Client changes on top of the artboard live in `src/styles/home/10-additions.css`** (tool logos, draggable rows, video autoplay, reduced-motion fallbacks), loaded last. The one exception is the scrolled header (content-column width, 72px), which sits in `08-responsive.css` because it shares the header breakpoints. Record every deliberate difference from the canvas there with a comment saying the client asked for it.
- **Every page gets the text and scroll animation for free, and the design never changes for it (client rule).** The page's `h1` rises out of a blur on load, and every section `h2` does the same as it scrolls into view, its accent line (`.it`, `.n-ac`) a beat later (`.txr` in `src/app/globals.css`). Animations only move opacity, position and a blur that clears, so once they finish every element is exactly as the canvas draws it; never animate colour, size or layout. New sections need nothing for this.
- **Every page gets the scroll reveal for free.** `ScrollReveal` (in the root layout) fades and lifts section heads (`.g-head`, `.s-head`, …) and the cards of the usual lists into view, once each, and skips what already moves on its own. A new section that uses those classes needs nothing more; otherwise mark a block `data-reveal`, a list whose children should come in one after another `data-reveal-stagger`, and anything that must not move `data-no-reveal`. Smooth scrolling (Lenis) is site-wide too. Both respect reduced motion.
- **Scroll and drag maths is pure and tested** in `src/lib/scrollProgress.ts` and `src/lib/drag.ts`. Components only measure the DOM and write the results; keep new arithmetic there. `.hp` uses `overflow: clip`, never `hidden`, or the pinned (sticky) sections stop pinning.
- **Styles.** Tailwind v4: no `tailwind.config.js`; brand tokens live in `@theme` in `src/app/globals.css`. New UI uses tokens (`bg-forest`, `text-slate`), no hex in components. The design's own stylesheet for a page lives in `src/styles/<page>/` (ported from the canvas and pruned to the rules the page uses). Keep its class names when editing markup, or the design breaks silently.
- **Never `console.*`** (lint-enforced). Use `@/lib/logger`.
- **Import zod from `@/lib/zod`** (lint-enforced).
- **Env comes from `getEnv()` in `src/env.ts`**, never `process.env` in feature code. Nothing secret ever gets a `NEXT_PUBLIC_` prefix.
- **SEO on every page (client rule), without changing the design.** Inner pages set their metadata with `pageMetadata({ title, description, path })` from `src/lib/seo.ts` (title under 60 characters, description 70–160, canonical, Open Graph and Twitter cards with the share image). Add every page to `src/app/sitemap.ts`: `e2e/seo.spec.ts` walks the sitemap and checks each page for a title, a description, its canonical URL, share images, exactly one `h1`, `alt` on every image and JSON-LD that parses. Use real headings in order, descriptive link text, and `priority` only on the image that is the page's largest first paint.
- **Structured data mirrors the page.** JSON-LD is built in `src/lib/jsonLd.ts` from the same content the page renders (breadcrumbs, FAQ, the lists a page shows with `itemListJsonLd`, a case study with `caseStudyJsonLd`); never mark up something the visitor cannot see, and only give an item a `url` when that page exists.
- **Accessibility is part of done:** real `<button>` and `<a href>`, `aria-expanded` on toggles, `alt` on every content image (`alt=""` for decoration), visible focus.
