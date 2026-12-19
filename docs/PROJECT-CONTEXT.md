# Naxified: project context

Everything a new Claude session or project needs to carry on the Naxified website work: who the client is, how they work, the deploy, the open items and the links. AGENTS.md points here, so every session that opens this repository reads it. Keep section 0 and section 7 current at the end of each piece of work.

First written on 12 Dec 2026 from the cloud session "naxified (dev)" (session_011esysusd4VpQqinX4jCxTj).

## 0. The last conversation (read this first when asked "ami last ki niye kotha bolsi")

These are the last things worked on, newest first:

- **Service page tab lists: the card opens under the tapped tab (19 Dec, client: "j heading oi heading er niche card hobe").** Below 1024px, Brand Identity's "Brand Guidelines" (2.1 to 2.4) and Website Development's platforms show the open card right under the tapped tab, not below the list (`03-responsive.css`, scoped `:has` on the block only); `ServiceToggles` keeps the tapped tab still on screen. Laptop unchanged (the scroll-turned book). Staging, main after the client checks.

- **Smaller buttons on phones, pairs on one line (19 Dec, client: "mobile a button gula arektu choto hole vlo dekhabe", "button 2 ta ek line a").** At 640px and below every pill is 48px tall (was 56) with a 14px label and a 36px icon (was 15 and 40), the small pills 44px: the size the Home banner's buttons already had on phones. The two buttons under every inner banner (PageHero on Services, Projects, Reviews; the service pages; Partnership) now sit side by side like Home's, label left and icon right, a size smaller below 375px. The dark "Next Project" band's "View Case Study" and "See All Projects" (case studies, Projects) share one line too, 13px; below 375px they stack at full width, as they cannot fit. All at the end of `10-additions.css`. Laptops unchanged. Staging first.

- **Home "What We Do" on phones: the card opens under the tapped service (19 Dec, client: "jetay click korbe oitar niche card ta dekhabe ..sobar niche na").** At 640px and below the showcase card sits right under the service tapped instead of below the whole list; the tapped row stays where it was on screen while the other card closes. The services no longer change on their own on phones (the card would jump from row to row). Tablet and laptop unchanged (`08-responsive.css`, `ServiceTabs.tsx`). Staging, main after the client checks.

- **Projects folder buttons fill black on hover (19 Dec, client: "button hover black like other buttons", screenshot of the industry cards).** Each folder card's "N Projects" pill on `/projects` (All Projects, E-commerce, Staffing …) now fills solid black from the bottom on hover or keyboard focus, like every other pill on the site, and its arrow turns white (client: "hover icon white"); at rest it stays forest with a mint arrow (`projects/02-library.css`). Staging first, main on the client's word.

- **Full-width buttons no longer look half empty (19 Dec, client: "button amn j j jaygay amn koorso oi sov jaygay ata thik koro", a phone screenshot of Contact's "Send Your Message").** Every page was scanned at 390, 768, 1024, 1180 and 1440 (and the phone menu opened) for pill buttons whose label and icon sat left with an empty right side. Two were found, both on phones: Contact's send button (it stretches below 1024px) now keeps its label left and its round icon at the right end, like the FAQ card's and the phone menu's full-width pills (`contact/03-responsive.css`); the phone menu's "Chat On WhatsApp" had no pill drawn at all (`btn-line` has no style) and no icon, so it is now a white pill with the WhatsApp logo at the right end (`MobileMenu.tsx`). Rule for new full-width pills: label left, icon at the right end (`justify-content: space-between`). Staging first.

- **Reviews banner on phones and tablets (19 Dec, client: "aie section ta amn kno??").** Below 1181px the three video reviews kept the laptop fan's absolute places: on a phone the middle video stayed 230px wide, the right one ran off the screen and the written review covered the names; on a tablet it covered the outer two names. Now (below 1181px) the three videos stand side by side in a row, the outer two tilted 4° and a little lower, and the written review sits under them; on a phone the 5.0 score sits beside its stars with the six flags on a line under them. `src/styles/reviews/02-responsive.css`; 1181px up unchanged. Staging first, main on the client's word.

- **Phone menu: Services is an accordion (19 Dec, client: "ata ki kaj koro buji na").** The services stood open under a small "SERVICES" label below Contact Us, so the menu read as one long list. Services is now a row after Home (the desktop order), drawn like the other links with a chevron; a tap opens All Services, the six services and the free call below it, the chevron turns, and the list grows smoothly (grid rows, none with reduced motion; closed links are `inert`). It starts open on a services page. `MobileMenu.tsx`, `10-additions.css`. Staging first, main after the client checks.
- **About team in number order on phones (19 Dec, client: "1,3,5 aie bhabe kno??").** The team runs in two offset columns (odd numbers left, even right); below 641px the columns stacked, so the list read 01, 03, 05, 07, 09, then 02 … 08. Now the columns fold into one list and each card takes its place by its number (`--n` on the card, `03-additions.css`). Tablet and laptop unchanged. Staging first, main on the client's word.

- **Partnership: "From Introduction To Payout" stands still (17 Dec, client: "black scroll animation er dorkar nai").** The dark payout timeline no longer fills its line and raises its stops with the scroll: all four stops show at once, the last one lit, as the artboard draws it. `PayoutLine` and its rules in `partners/03-motion.css` are removed.

- **Every round arrow white on its dark circle (17 Dec, client: "icon white" on page after page).** The white and glow pills' forest or soft black circle ("View All Services", "Book A Free Call") has a white arrow at rest (hover still fills the circle white with a forest arrow); About's open service row arrow and the "Watch Her Review" play icon are white. Play buttons on white circles (Home video cards, Reviews) keep their forest icon. All in `10-additions.css`.

- **White arrows on the dark "Next Project" band (17 Dec, client).** The band closing every case study (and the one on Projects) has white arrows in "View Case Study" and "See All Projects" (`10-additions.css`). Same day, all the 17 Dec icon changes went to main on the client's word.

- **SEO & AEO: white Next Step arrow, blue verified steps (17 Dec, client).** The plans' "Next Step" card's mint circle has a white arrow, and the four steps' "You approve / review / receive" line wears the blue `VerifiedBadge` in place of the green check (`SeoSteps.tsx`, `10-additions.css`).

- **White open icons, white "Next", no View bubble on service project cards (17 Dec, client, main site).** An open question's × (service pages, Partnership, Contact) is white on its dark circle; the Website Design decisions' "Next: …" pill has a white label and arrow at rest (`10-additions.css`); the "View" cursor bubble no longer shows over any project card on the service pages (`CursorBubble` skips `.svp` and, the same day, every card on Projects `.pj-site`, unless an element asks with `data-cursor`).

- **White arrow on the main pills' hover (17 Dec, client: "icon white", Home "View All Projects").** On hover the forest (main) pills fill black and their round icon fills mint; its arrow was forest and is white now, on every forest pill site-wide (`--bf-ic-ink` in `10-additions.css`). The other pills' icons fill white on hover, so their arrow stays forest. Staging, then main.

- **White arrows on the open service (17 Dec, client: "active thakle bitorer icon gular color white thakbe", main site).** On Home "What We Do", the open service's round arrow and the round arrow on its panel card were mint on soft black; both are white now (`10-additions.css`). Staging, then main on the client's word in the same message.

- **FAQ's last card ran over the next section (16 Dec, client, on naxified.com).** Two causes. The AI Automation workflow bento is also called `.aw`, like each FAQ answer's wrapper; after a visit to AI Automation its stylesheet stays in the page, and its grid areas and 16px gap added two empty rows under every question (cards 88px to 120px). And on a laptop (1361px up) the question list carried the artboard's inline `position: absolute`, so the section did not grow with it and the last card ran 101px past it. Now the FAQ's `.aw` resets `grid-template-areas` and `gap`, and the list sits in the grid at the artboard's place (12px up, 62px left, 784px wide) on a laptop too (`10-additions.css`). Home, Services and Contact measured at 1440, 1405, 1280 and 390, direct and after AI Automation: the last card stays inside its section. Naming rule: give a new section's classes a page prefix, never a bare short name another page may use.

- **Softer, neutral card shadows site-wide (16 Dec, client: "card er shadow gula agektu komaba and color ta halka black er modde rakhba").** Every outer drop shadow in `src/styles/` (216 rules: cards, panels, pills, the Home showcase stage) is now plain black (`rgba(0, 0, 0, …)`) instead of the forest or near-black green tint, at half its old strength, with its offset and blur 15% shorter. Rings, inset lines, mint glows and the Kordal brand mock's brown shadow are unchanged. Then (client: "aie type border o ami halka black cai, full card, full site") the Home showcase lost its mint ring and halo, and every thin card border and line in the green tint (`border*`, `outline`, 1-2px box-shadow rings, `--bd`/`--ln`-style variables: 246 rules) is the same alpha of black, a tenth lighter. Accent borders (forest above 0.2, mint) and white lines on dark panels stay. Keep new shadows and borders in this style: black, low alpha. Staging first; goes to main with PR #92 on the client's word.

- **Lighter service pages, no "You're Here", reviews stars (15 Dec, client: "aie page a dukle ram full hoye jay animation atkai jay", "service er single page gulay duklei onk besi ram lage", "remove text", "amn jekhane jkhane amn vull korso oita sov thik koro").** The service pages restyled far too much every frame. Three page-wide `:has()` rules (`.hp:has(.e5)`, `.hp:has(.sx6)`, `.hp:has(.sx7)`) made any change anywhere restyle the whole page (about 4,200 elements, many times a second on AI Automation): the page is now named by `data-svc` on its wrapper and a recalc touches about 130. The gold stars match on the star itself (`svg:not(:only-of-type) > use[href^="#i-star"]`), not with a page-wide `:has()`. The page curtain's loader ran behind the hidden curtain on every page: it now runs only while the curtain is up (`.pg-cur.on`). `AutoStory` writes a value only when it changed, `--sp` only for a story that asks (`phase`) and the pointer's `--cx`/`--cy` on the pointer (`pointer`); the AI Automation tools' arrival loop now rests once its cards catch up, and the lead board writes its line on the line alone. AI Automation's banner title can no longer stay hidden (a 3s guard, and no split once the page is in the background). The "You're Here" tag in the services menu is gone (the mist card stays). Reviews: the quote mark sat on the fifth star at ≥1181px (`.rx-wt` stretched); also fixed the Partners URL bar cut on phones and SEO's legend icon on phones.

- **No project twice across the project showcases (15 Dec, client: "ek jaygay ekta use hole onno kno jaygay ata jate duplicate na thake", "sudu project card er belay").** Every project card on the site now shows a different project, filled from the client's own /projects work (concepts included, labelled). Home Selected Work: GPA, Fluffy, Cayman, Tempo (in Grace Dental's place, client's pick), CultureFit. Home Recent Work (data in `src/content/home/recentWork.ts`): each project as a pair, its iPad then the same site on an iPhone (client: "tab a jemta mobile a o setai thakbe"): Hartwell, Alto, AGG, Marlow, Morrow, Canines, Empowered, Pet Beauty, Zeifmans (18 devices; the store phones shot from their live sites at 390px, the Hartwell and Marlow phones rendered from the Wellness canvas at 390px, every phone with a 50px safe area at the top under the status bar; iPads cut from the /projects screens; concept labels say concept). About reel: Arpin, Pets Lounge, Calder, Hollis House (concept alt text says "designed", not "built"). Website Design's two project cards: Prestige and Staffing Service USA (new desktop scenes drawn in HTML like the AGG one). Website Development's live sites: Cohen & Co, Noble Smile, Scrubby Dubby Doo, each linking to its case study. Not counted as project cards (client): the related-service pictures, the Home service panels, the Home About chip and the Partnership banner. Staging first.

- **One icon style (15 Dec, client: "booking icon ta khub e bakje lage", "kisu icon vlo kisu icon khub e baje", "search icon, code icon agula khub baje").** The Solar Bold Duotone icons looked uneven: where an icon's shape lives in its pale half (search, code, calendar, file, inbox) it read as a faint blob beside the crisp ones. A Solar outline over a tint (PR #86) did not please the client either ("ekhono vlo lage na"); from four styles shown side by side they picked Phosphor Bold, the arrows' own family. Every content icon in `IconSprite` (49, the eye icons included) is now Phosphor Bold, so all icons on the site share one line weight, the calendar in "Book A Free Call" included. Staging first, main after the client checks.

- **"Something went wrong" on the live Home page (15 Dec, client: "amn problem jate knoi na hoy").** Seen twice on the client's Chrome (10:21 and 13:41 UTC). Not the server: the container had not restarted, no deploy ran between, every page and script answered 200, and it could not be reproduced elsewhere, so it is a JavaScript error in that browser falling into `src/app/error.tsx`. Now a page that breaks (1) reports the error to the server log (`/api/client-error`, a `client-error:` line in `docker logs naxified-web-prod`, with message, stack and browser) and (2) reloads itself once, so the visitor sees the page and not the error screen; only a second break within 30s shows the screen, so it never loops (`useErrorRecovery` in `src/components/shared/ErrorRecovery.tsx`, `src/lib/clientError.ts`). `global-error.tsx` does the same for the root layout. The SSL warning the client saw the same morning was their ISP's stale DNS sending them to the old Hostinger host (cert expired 6 Dec); the VPS cert is valid to 24 Feb 2027. Next: read the `client-error` log line the next time it happens to fix the cause itself.

- **Two concept folders on Projects (15 Dec, client: the two Claude Design canvases, each design its own single page).** The client's Pool Builders canvas (7 home pages) and Wellness canvas (9 home pages) are now two new folders on /projects, Pool Builders and Wellness, after Pet Care. Each design is its own project with a case study in the GPA shape (`src/content/projects/case-studies/<id>.ts`): Calder, Ellery, Whitcomb, Langford, Ashcroft, Thayer, Tolliver (pools) and Hartwell, Bayline, Marlow, Whitcombe, Ashford, Linden, Hollis, Delmar, Brennan (wellness). All 16 brands are made up: each page says so, its Client fact reads "(Fictional)", its Industry "<X> Concept" and its Services "Concept Website Design". Screens rendered from the canvases at 1440 and scaled to 1200 (WebP q90). Sitemap, llms.txt, the footer's Industry links and the About reel pick them up. The SEO e2e test walks every page, so its timeout is 180s now. Staging first, main after the client checks.

- **One banner heading size on the inner pages (15 Dec, client: "home page bade baki sov page er bennar er heding text size ak howa ucit").** Measured every inner page's h1: 66px (Reviews), 72px (the PageHero pages, Contact) and 116px (the six service pages and Partnership). All of them now use the PageHero size, accent line included: 72px on a laptop, 64px below 1024px, 44px below 761px, weight 600, line height 1.02, tracking -0.04em (one rule at the end of `10-additions.css`, on `.hp.site`, so Home keeps its own banner). No sideways scroll at 1440 or 390. Same message, the client set the workflow again: staging and main stay identical, every change goes to staging first, and to main only after they check it and say so.

- **Premium icons, faster page change, current service marked (15 Dec, client).** The client found the site's icons looked like every AI-made site and picked Solar Bold Duotone from three sets: the 47 content icons in `IconSprite` are Solar now (CC BY 4.0, credited in the file); arrows, chevrons, plus, minus, close, check, stars, play, quote, copy, eye and the brand logos stay. Changing page felt slow: the curtain now covers in 0.42s and lifts in 0.6s (was 0.6s, then 0.1s and 0.8s), and the next page starts loading on the press. The services menu marks the service page being shown with a mist card, laptop and phone (its "You're Here" tag was removed the same day, client). The gathering sections (`ScrollAssemble`: Brand Identity's "Identity in use" and "How it works", SEO & AEO's "Where You Show Up") arrive in a shorter scroll (span 0.18, catch-up 0.34, lag 0.35). Then, as the client found the scroll-driven card arrivals cheap-looking and heavy ("paltu", "boring", AI Automation's "Workflows We Build" and the like): the piles (`ScrollPile`: related services, the services list, Combinations, Brand Identity's deliverables, Website Development's live sites) no longer spread with the scroll; their cards push up 56px and fade in one after another through `ScrollReveal` (musemind). The workflow bento no longer fans in like a hand of cards: each card rises in (56px, 0.7s). `ScrollAssemble` plays its gathering once on its own clock (0.9s, power3.out) as a card comes into view, instead of following the scroll. The tools hub's beams on AI Automation are unchanged. Still slow from far away: every page change downloads its page (300-840KB before gzip) from the server in Kuala Lumpur with no CDN, and `inlineCss` repeats the CSS in it.

- **Process card 04 black (15 Dec, client: "aie card ta black koro").** On Home, the fourth process card (Automate & Grow) is the soft black `#1c1c1c` with a faint mint glow in its corner, white words and mint accents, in place of the mint gradient (`10-additions.css`). Then (client: "sov gula black hobe bg") the round arrows of the /services list and the /projects cards are soft black with a white arrow at rest too (were white, forest on hover). The client asked for these on the main site.

- **Industry in the footer (15 Dec, client).** The client sent a footer column titled "Industry" and asked for one on the main site, from our own projects. The footer now has an Industry group (in the place the canvas's sixth column had): E-commerce, Accounting & Advisory, Staffing & Recruiting, Healthcare & Dental, Travel & Tours, Pet Care & Grooming, one per project folder (their names in `industry` on `PROJECT_FOLDERS`, `src/content/projects/projects.ts`). Each links to `/projects?industry=<folder>`, which opens that folder at once and scrolls to it (`IndustryFromUrl` in `ProjectExplorer`, in its own Suspense so the folders stay in the HTML). Also: on phones (no hover) the rolling link labels drop their shadow, which peeked under a label that wraps (the footer's E-commerce Development). Staging first, then main.

- **SEO, AEO and GEO on the main site (15 Dec, client's doc).** The client sent a guide ("The Search Console Regex", Klint AI) and a screenshot of AEO, PPC, GEO and SEO results, and asked for the best SEO on naxified.com with no design change. The guide's method needs Search Console data (queries of eight words or more, last 16 months, then the question as a heading with a two-sentence answer); the site is new there, so that part waits for the client's export or a Search Console service account. Done now, with nothing on screen changed: keyword titles on every inner page, the service pages and the case studies (all under 60 characters); three descriptions that ran over 160 trimmed; `/llms.txt` for AI assistants (`src/lib/llms.ts`, built from the content); the Contact page's structured data gives the business a full postal address (local search and Google Maps). Branch `claude/project-thread-v9bjxp`, PR into `main` (client asked for it on the main domain), merged only on the client's word.

- **Smoother animations with GSAP and Three.js (13 Dec, on staging for review).** The client felt the site's motion was not smooth and asked for GSAP and Three.js (their own skills, on their PC in `D:\claude-skills-archive\local-skills`). Lenis now runs on GSAP's ticker; the scroll sections (pins, piles, rolling lists, the trace line) draw in the same frame as the scroll, reading first and writing after; the sticky header no longer hit-tests the page every frame (it was the costliest thing while scrolling); the scroll reveals and heading blur play on GSAP ScrollTrigger; the banner pointer light is a Three.js shader. Measured at 4x CPU while scrolling: long tasks on Home about 4.3s to 1.3s, About 2.5s to 0.6s, Services 0.75s to 0.3s, AI Automation 37s to 20s. PR into `feat/home-page` from `claude/project-thread-g42f8o`; main only after the client checks staging. Round 2, after the client said they could not see any GSAP text or card animation: every section heading (and each page's h1 on load) rises word by word out of its own mask with GSAP SplitText (`src/lib/splitHeading.ts`, gradient accents keep one continuous gradient), and cards rise from further down and grow into place one after another. Round 3, after the client pointed to musemind.com (same stack: GSAP, ScrollTrigger, SplitText, Lenis): Lenis lerp 0.1; section headings rise line by line out of masks (0.9s expo), the page title letter by letter on load; cards and heads are pushed up 56px (0.7s power3, 0.07s apart); label pills and buttons in a head pop in with back.out(1.8); big cropped pictures zoom a little as they enter and leave (`MediaZoom`, laptops and up); a "View" cursor bubble over project pictures (`CursorBubble`). Not done: a line-draw for dividers and the preloader (asked the client first). Round 4 (14 Dec), after the client said it still did not feel as smooth as musemind: measured both sites side by side while scrolling (musemind about 86% of frames on time, ours 60–64%; the cost is drawing, not JavaScript: the glass blurs and the hero's stacked layers are redrawn every frame). Added the musemind page change curtain (`PageCurtain`: a forest sheet rises over the screen on a click to another page and lifts off the new one), rolling labels on the header and footer links (`Roll`, `.n-roll`), and dropped two blurs nobody could see (the dark showcase card, the cursor bubble). Then, on the client's word: the curtain is near black with the Naxified logo rising into its middle, and the hero's scroll blur is much lighter (36px to 12px, text 28px to 10px, less grey). The main (forest) buttons now take the headings' green accent gradient and fill solid black on hover, and every other button fills with that gradient on hover (client request). Also on the client's word: the trailing cursor dot is gone (only the "View" bubble over project pictures stays), a click on the Home "Real Websites" screen opens its case study, and every running row (logos, keywords, reviews) speeds up with the scroll and turns round when scrolling up, like musemind's reviews (`ScrollMarquee`). The Recent Work device screens go left on a scroll down and right on a scroll up; the header's current-page pill and the open service's arrow in What We Do are black; the video feedback cards no longer pile and spread with the scroll (arrows, drag and autoplay stay); heading accents no longer cut off their descenders. Round 5 (14 Dec, client): the device rows run under the pointer (they paused on hover, so they seemed not to follow the scroll); the video feedback row drifts left on a scroll down and right on a scroll up (`scrollDrift`, `--sx`); every small round arrow and pill that was forest (service cards, menu chevron, FAQ, header pill, the "View" bubble) is a soft black `#1c1c1c` (`--nx-soft-black`; button hover stays solid black); buttons on dark panels fill white on hover; the header's current pill over dark sections wears the heading gradient; every button fills solid black on hover except on dark panels (white); on Brand Identity (and wherever they are used) the Kordal mosaic and steps gather faster (over 30% of the screen, was 50%), the piles spread faster (35%, was 55%) and the brand kit plays in about half the time; every service page plays its CSS motion 1.4x faster (`ServiceTempo`), its stories (`AutoStory`) 1.25x, and its once-seen blocks start sooner; the curtain shows the favicon's four-tone mark instead of the full logo, its four pieces lighting one after another like a loader; the scroll reveal now watches with an IntersectionObserver instead of ScrollTrigger.batch, so cards further down (the FAQ) no longer stay pushed down over the next section when the page grew after load. 15 Dec, on the client's word (no motion that does not suit a phone), below the laptop layout (1023px): the Home About statement stands still instead of pinning and lighting word by word, the hero no longer blurs as it scrolls, the video feedback row no longer drifts, the About mission and vision stand one above the other instead of pinning, and the services story keeps its groups open (the still layouts they already had for reduced motion). The banner stays exactly as designed on laptops (client); look-preserving tries to make it lighter gave no measurable gain. Then, also on the client's word (15 Dec, below 1024px): the Home "Real Websites" stage no longer pins for 3700px; it stands as a list, each screen above its project's text, and a tap on a screen opens its project. The Home banner on phones (640px and below): the heading always breaks as "We Design, / Develop And / Automate Your / Growth." and its size follows the screen width (at 414px "And" was alone on a line), and the two buttons sit side by side a size smaller instead of stacked; on the smallest phones (below 375px) the reviews and platform row keeps inside the screen. Item 3, magnetic buttons, was built and turned down by the client ("button ager motoi rakho", PR #69 closed); item 5, divider line draws, dropped by the client. Item 4 (15 Dec): a preloader, after musemind.com. The first time the site opens in a visit, the curtain's near-black sheet covers the screen with the favicon mark lighting piece by piece, and lifts once the page has loaded (at least 1.1s, at most 2.6s from the start of the load); the banner's motion and the h1 play as it lifts (`Preloader`, `src/lib/pageReady.ts`). On staging the first version waited for React, which starts some 3s after the first paint there, so the sheet stayed 4s or more; it now runs from an inline script in the page head and CSS, and lifts by 2.6s at the latest. Not on later loads in the same visit, with reduced motion or without JavaScript. Then (15 Dec), after the client's PageSpeed report for naxified.com (mobile 78, LCP 5.5s): the phone's largest first paint is the hero lead paragraph, which waited invisible (opacity 0) for its turn in the banner's entrance and, on staging, under the preloader. Below 1024px it is now drawn from the first frame and only lifts and clears its blur (`h2-settle`, `10-additions.css`); laptops keep the fade. Lighthouse on a local build: mobile 57 to 79, LCP 7.3s to 3.7s; desktop 97. The preloader was then removed on the client's word (15 Dec): Google counted its black sheet as a screen with nothing on it (Speed Index 6.3s on staging against 4.2s on main), so the PageSpeed score did not rise with the faster LCP. Still open: fixing the 8 old failing e2e tests.

- **Three e-commerce projects on Projects (13 Dec).** Morrow Coffee Roasters, Alto Coffee and Tempo Cold Brew (the client's latest work, live at morrow-seven-theta, alto-eta and tempo-xi-ruddy on Vercel) are on /projects in a new **E-commerce** folder, listed first, each with its own case study page (`/projects/morrow-coffee-roasters`, `/projects/alto-coffee`, `/projects/tempo-cold-brew`) in the GPA shape. The screenshots were taken from the live sites at 1440px and scaled to 1200; the hero backdrop is the hero with every word, button and card hidden; the framed and perspective scenes were drawn in HTML. Copy says only what the sites show. Seven folders now: the last one sits in the middle column. The client asked for it straight on main, with Claude doing the push and merge (no staging step this time).

0. **Brand Identity, "Is Your Brand Costing You Clients?" (12 Dec).** The light that passed across the six dark cards once in view (lighting the lines and icons) is removed; the grid is the artboard's, standing still. `CellLight` and `src/lib/glow.ts` went with it. Also on every FAQ "Still have a question?" card (service pages and Partnership), Habib's photo only fades in: the ring that grew out of it and the pop are gone. On staging; main after the client approves.
1. **E-commerce platform comparison restyled (12 Dec, PR #52, merged and deployed).** The lit Shopify column is plain black with white text (was green), with no shine passing down it; while it weighs Custom Build and WooCommerce it passes as a faint shadow and turns solid on Shopify. The "Set Up On Every Platform" chips (Card Payments, Digital Wallets, …) now only fade in: no grow and no light passing along them. `src/styles/service/20-compare.css`. PR from `claude/project-thread-lvrbvf`.
2. **Images not loading on phones (12 Dec).** The server answers every image (all 200, cache HIT). The cause was Safari on iPhone: it only fetches a lazy image once layout puts it near the screen, so images that reach the screen by animation (logo and project marquees, dragged rows, slide-in stacks) stayed blank. `OffscreenMotion` now asks for all of a section's images once the section is within 400px of the screen. PR from `claude/project-thread-xz3waj`.
3. **Moving the work here.** The client wanted this session's context moved into a Claude project. This file was made for that.
4. **naxified.com would not open on iPhone or Safari.** Safari says "the server can't be found". The cause is the domain's DNS, not the code: Hostinger's nameservers answer REFUSED for naxified.com. The client has to add, in hPanel (Domains → naxified.com → DNS):
   - `A @ → 187.127.124.251`
   - `A www → 187.127.124.251`

   A local-session card was made to do this through Claude in Chrome, but it has not been run yet. **This is the most urgent open item.**

5. **Lighter pages for iPhone (PR #49, merged and deployed).** Sections pause their motion off screen. On phones the hero is lighter and the marquees stop off screen. GPU layers went from about 516MB to about 87MB.
6. **Other recent work, all merged (PRs #47 and #48):**
   - main headings, card titles and names drawn in black
   - review stars made gold
   - every button's icon turns white on hover
   - each footer social icon fills with its brand colour on hover
   - numbers on Glow badges written in white
   - the "2 Services" pill removed from the services overview
   - the brand grid light no longer follows the mouse, and the SEO card light and the CTA steps light were removed
   - the blue verified badge put on the CTA's free call line
   - the service names in "What We Do" drawn in black

## 1. Who and how to talk

- **The client:** owns the Naxified agency (Habib, founder).
- **Language:** replies in Banglish (Bengali written in Latin letters), short and plain.
- **Feedback style:** the client sends screenshots with red boxes and one-line requests, e.g.:
  - "agula black koro" (make these black)
  - "remove koro" (remove it)
  - "main site a ano" (put it on the main site)

## 2. The project

- **Code:** https://github.com/naxified/naxified-web, a private repo owned by the Naxified org. GitHub is connected as **Arifur999**, a contributor with push access.
- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, pnpm, Tailwind v4, Vitest and Playwright.
- **CMS:** Sanity (project `bvprc5dk`, dataset `production`). The Studio lives in a separate repo, `studio-nexified`.
- **Rules:** `AGENTS.md`, which `CLAUDE.md` points to, holds all code rules and the map of every page and section. Read it first.
- **Design:** built from Claude Design canvases. The design wins over the code unless the client asks for a change.
  - Home: EtJBego1Y7TgAs2uVYQrSU
  - Services and service pages: NQK5VAuaiiKwgS78acVwHB
  - Full canvas v5: AsNr5zBZT22nMrC9JhDPr5
- **Commands:** `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check`, `pnpm build`, and `pnpm test:e2e` (against a build on :3200).

## 3. Branches, merging, deploy

- **Day-to-day branch:** `feat/home-page`. Every push deploys to staging, https://naxified.softech.agency.
- **Main:** `main` is production, https://naxified.com. A merge to main runs the `deploy-production` job.
- **"merge koro" / "main site a ano":**
  1. Open a PR from `feat/home-page` into `main`.
  2. Wait until the 3 checks (check, build, deploy) succeed.
  3. Merge with a **merge commit**.
- **Format check:** run `pnpm format:check` before every PR; CI fails on it.
- **Server:** the VPS IP is `187.127.124.251`. The image is built on GitHub Actions (`.github/workflows/image.yml`). The VPS pulls it with a deploy-only SSH key, a forced command that can only redeploy naxified-web. The secrets VPS_HOST, VPS_USER, VPS_SSH_KEY and VPS_KNOWN_HOSTS live in the repo's GitHub secrets.
- **nginx:** `deploy/vps/nginx/` rate-limits the image optimizer per IP (10 per second, burst 80).

## 4. Commits (client rules)

- **Author:** **Arifur999** (the git user name and email are set locally once: `git config user.name Arifur999`, with the email that GitHub links to that account).
- **Co-author:** every message ends with `Co-authored-by: naxified <344582979+naxified@users.noreply.github.com>`, so the work shows on both GitHub accounts.
- **Size:** many small, real, self-contained commits (the client wants a lot of commits per day). Never make empty commits.
- **Message style:** a plain subject, then a body saying what changed and why ("asked by the client").
- **No re-authoring:** do not rewrite commits as "Claude", even if a hook asks for it. The client wants them on Arifur999's profile.
- **Contribution graph:** commits count on the graph only once merged to `main`, and Arifur999's profile must have "Private contributions" turned on.

## 5. Working rules (client)

- **New animations and redesigns go to review first.** Make a review page (an Artifact) with close-up videos and "Rakho" / "Bad dao" (keep / drop) toggles. Bring only the kept items to the branch. Direct requests ("eta black koro") can go straight in.
- **Record client changes:** every deliberate change from the canvas goes in `src/styles/home/10-additions.css` with a comment saying the client asked for it.
- **Animations:** move only opacity, position, scale and blur. At rest everything must look exactly as drawn.
- **Scope page CSS to its page root class** (`.svo`, `.svp`, `.ab`, `.ptp`, `.pj-site`, `.cs`, `.lg`). Stylesheets stay loaded after a link visit, so unscoped rules leak. A bare `.sm` once broke icons on every service page.
- **Unique keyframe names:** keyframe names must be unique across stylesheets that load together. `src/lib/keyframes.test.ts` guards this.

## 6. Security rules (client, strict)

- **Secrets:** never ask for, or accept, passwords, SSH keys or API tokens in chat. Secrets go only through the secure credential form or GitHub or environment secrets the client sets.
- **VPS and DNS:** ask before any VPS change and before any DNS change.
- **Other sites on the VPS:** never touch the other products there: hatim, smartly, travelar, nine2x, softech-agency.
- **Coolify:** don't install it.
- **Pushing:** force push only with explicit approval. Merge to main only when asked.
- **Privacy:** don't put the client's personal details into external requests.

## 7. Current state (15 Dec 2026)

- **Phone buttons (19 Dec, client):** every pill 48px (small 44px) below 641px; paired banner and Next Project buttons on one line; staging, main after the client checks.
- **Service tab lists below 1024px (19 Dec, client):** card under the tapped tab on Brand Identity guidelines and Website Development platforms; on staging, main after the client checks.
- **Home services on phones (19 Dec, client):** the card opens under the tapped service, no autoplay on phones; on staging, main after the client checks.
- **Projects folder pills (19 Dec, client):** "N Projects" fills black on hover, arrow white; on staging, main after the client checks.
- **Phone menu (19 Dec, client):** Services is an accordion after Home with an "All Services" link; on staging, main after the client checks.
- **About team (19 Dec, client):** on phones the cards run 01 to 09 in order; on staging, main after the client checks.
- **Error screen:** a page that breaks reloads itself once and logs the error to the server (`/api/client-error`); the cause of the client's two "Something went wrong" screens waits on that log, 15 Dec.
- **Shadows (16 Dec, client):** every card drop shadow and thin card border is a light black (`rgba(0, 0, 0, …)`), no green tint; on staging, main with PR #92.
- **SEO (15 Dec):** keyword titles, trimmed descriptions, `/llms.txt` and a postal address in the structured data, in a PR into `main`. Waiting on the client: Search Console data for the doc's long-question method, a Google Business Profile for the Decatur office (the map results, "GEO") and Bing Webmaster Tools (ChatGPT search reads Bing).
- **Service page speed (15 Dec):** no page-wide `:has()` (pages named by `data-svc`), curtain loader only while shown, `AutoStory` writes only changes. On staging, main after the client checks.
- **Icons:** Phosphor Bold for every icon, the arrows' family (15 Dec, client's pick from four styles); page curtain 0.42s in, 0.6s out.
- **Banner headings:** every inner page's h1 is one size (72/64/44px), Home keeps its own, 15 Dec, client.
- **Workflow (15 Dec, client):** staging first, the client checks, then main on their word; staging and main stay identical.
- **Reviews banner (19 Dec, client):** below 1181px the video reviews are a row of three with the written review under them, no overlap; on staging, main after the client checks.
- **Main pills:** the arrow on the mint hover circle is white, 17 Dec, client.
- **Full-width pills:** label left, round icon at the right end (Contact send button and phone menu WhatsApp fixed 19 Dec, client); staging, main after the client checks.
- **Home What We Do:** the open service's arrow and its panel's arrow are white on soft black, 17 Dec, client.
- **Home Process:** card 04 (Automate & Grow) is black, 15 Dec, client.
- **Footer:** an Industry group (the project folders, each opening its folder on /projects), 15 Dec, client.
- **Animations:** run on GSAP (and Three.js for the banner light), with a page change curtain and rolling link labels after musemind.com, small round controls in a soft black and white hovers on dark panels. Everything up to PR #65 went to main on 15 Dec (PR #66, deployed). The phone cuts (PR #67), the Real Websites list and the banner on phones (PR #68) and the hero lead fix for PageSpeed (PR #73) went to main too on 15 Dec, on the client's word; the preloader was built and removed (PR #74), magnetic buttons turned down (PR #69).
- **Showcases:** no project appears in two project showcases (Home Selected Work, Home Recent Work, About reel, the service pages' project cards), 15 Dec, client; check the list in section 0 before adding one.
- **Projects:** 37 projects in nine folders (E-commerce first; Pool Builders and Wellness, 16 concept designs with fictional brands, last), each with a case study.
- **Shipped:** everything up to PR #49 is merged into main and deployed to production. Recent work:
  - black headings and titles across the site
  - gold review stars
  - button hover that fills from the bottom (after muselinka.com) with a white icon
  - brand-colour social icons in the footer
  - the blue verified badge on the CTA
  - the live map on About
  - the Services mega menu
  - lighter pages for iPhone: sections pause their motion off screen, a lighter hero on phones, layers down from about 516MB to 87MB
- **Problem now: naxified.com does not resolve.** The domain's nameservers are Hostinger's (horizon.dns-parking.com and orbit.dns-parking.com), and they answer REFUSED. The DNS zone is missing or was reset in Hostinger. Fix it in hPanel: Domains → naxified.com → DNS. Add:
  - `A @ → 187.127.124.251`
  - `A www → 187.127.124.251`

  A local-session card, "Fix naxified.com DNS in Hostinger hPanel", was proposed for doing this through Claude in Chrome.

- **Images on phones:** fixed in code (see section 0); live once its PR is merged to main.
- **E-commerce comparison:** plain black Shopify highlight and still set-up chips are live (PR #52).
- **Brand Identity signs grid and the FAQ card's avatar ring:** both off on staging; go to main after the client approves.
- **Still pending from the client:**
  - fix the DNS above
  - submit https://naxified.com/sitemap.xml in Google Search Console
  - set the Resend API key on the server for the contact form; until then the form offers WhatsApp
  - set up Sanity Studio and the webhook (`/api/revalidate`)
  - have a lawyer review the Privacy Policy and Terms
  - provide the Behance profile link for the footer
- **Button animation reviews:** rounds 1 and 2 (10 and 20 concepts) were rejected. The client then asked for muselinka's "See all case studies" fill, which is live. The concept branches are not merged.
- **Rejected earlier:** three footer redesigns, Reviews banner concepts, five menu concepts. The client later chose the Musemind-style mega menu.

## 8. Sessions and links

- **Main dev session (this one):** session_011esysusd4VpQqinX4jCxTj. It can be pulled to a computer with `claude --teleport session_011esysusd4VpQqinX4jCxTj`, run inside a clean clone of the repo.
- **Sub-session "Naxified deploys":** session_011esysvK7jnVzh5xiMsBQy2, which handled the production deploy (PR #43).
- **Deploy overview page:** https://claude.ai/artifact/Y4XV6gb8xzFGYQg7hE6GRu
- **Review pages (Artifacts):**
  - Services menu: https://claude.ai/artifact/Qu4Vz5ry9T27Keh4fidqjL
  - Footer: https://claude.ai/artifact/ScieCPmeW8dV57YtUwHkzj
  - Countries: https://claude.ai/artifact/1GDZDtey7jgrp2sR3ubT2F
  - Buttons round 1: https://claude.ai/artifact/5McxBXkZRD46k59wSKNi4p
  - Buttons round 2: https://claude.ai/artifact/QzJv6cxMeTG1GkXctBd79J
  - Muselinka circle-swap: https://claude.ai/artifact/FP9Q1hLAArLnbWAbR6YU27
  - Rising fill: https://claude.ai/artifact/DSC2TunoWhjAeZQR696GuJ

## 9. Connections

- **GitHub:** connected on the claude.ai account as Arifur999. This works in any new session or project.
- **Sanity:** a token ("Sanity import token (Editor)") is saved as a network secret for `bvprc5dk.api.sanity.io` on the Default cloud environment. Every cloud session on that environment gets it.
- **Not connected:** there is no browser control in cloud sessions. Hostinger work needs a local session with Claude in Chrome, or a Hostinger API token added through the secure form.
