import type { CaseStudy } from "@/content/projects/caseStudies";
import cohenHero from "@/assets/case-studies/cohen/hero.webp";
import cohenHeroBackdrop from "@/assets/case-studies/cohen/hero-backdrop.webp";
import cohenSceneFramed from "@/assets/case-studies/cohen/scene-framed.webp";
import cohenSceneIso from "@/assets/case-studies/cohen/scene-iso.webp";
import cohenPage from "@/assets/projects/cohen.webp";

// The Cohen & Co case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const cohenCaseStudy: CaseStudy = {
  slug: "cohen-and-co",
  name: "Cohen & Co",
  description:
    "How Naxified designed a website for Cohen & Co, a tax, assurance and advisory firm across the US, that gives a large firm the feel of a trusted advisor.",
  title: "Making A Large Firm",
  accent: "Feel Personal.",
  lead: "Cohen & Co is a tax, assurance and advisory firm with offices across the United States. We designed a calm, editorial website that gives a large firm the feel of a trusted advisor.",
  facts: [
    { label: "Client", value: "Cohen & Co" },
    { label: "Industry", value: "Accounting" },
    { label: "Location", value: "United States" },
    { label: "Services", value: "Website Design" },
  ],
  scene: cohenSceneFramed,
  sceneAlt: "Cohen & Co homepage design on a desktop screen",
  brief: {
    title: ["Show The Scale,", "Keep The Partner."],
    text: "A national accounting firm has to prove its depth to funds and large companies without losing the clients who want someone who knows them. The site had to carry both messages at once.",
  },
  approach: {
    title: ["Write It Like", "An Editorial."],
    text: "We paired a serif headline with quiet monospace labels and generous white space, so the firm reads like a considered publication rather than a sales page. Credentials, practices, industries and offices each get their own calm, ruled section.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Cohen & Co homepage makes a personal promise, backs it with credentials and offers two ways to start. Hover a decision to find it on the page.",
    path: ["Cohen & Co", "Homepage", "Desktop"],
    screen: cohenHero,
    screenAlt: "The Cohen & Co homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 675,
    backdrop: cohenHeroBackdrop,
    layers: [
      { name: "Background", kind: "image", file: "hero-bg.png", rect: { x: 0, y: 0, w: 1200, h: 675 } },
      { name: "Announcement Bar", kind: "shape", rect: { x: 0, y: 0, w: 1200, h: 35 } },
      { name: "Logo", kind: "image", file: "cohen-logo.svg", rect: { x: 47, y: 54, w: 146, h: 30 } },
      { name: "Menu", kind: "text", rect: { x: 287, y: 61, w: 500, h: 22 } },
      { name: "Client Portal", kind: "text", rect: { x: 893, y: 61, w: 89, h: 22 } },
      { name: "Search Button", kind: "shape", rect: { x: 994, y: 49, w: 42, h: 42 } },
      { name: "Contact Button", kind: "shape", rect: { x: 1038, y: 47, w: 115, h: 45 } },
      { name: "Credentials Strip", kind: "text", rect: { x: 45, y: 149, w: 1109, h: 41 } },
      { name: "Headline", kind: "text", rect: { x: 45, y: 229, w: 1013, h: 93 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 45, y: 322, w: 901, h: 88 } },
      { name: "Intro", kind: "text", rect: { x: 45, y: 443, w: 386, h: 103 } },
      { name: "Explore Button", kind: "shape", rect: { x: 46, y: 563, w: 188, h: 55 } },
      { name: "Partner Link", kind: "text", rect: { x: 245, y: 578, w: 101, h: 23 } },
      { name: "Accent Bar", kind: "shape", rect: { x: 504, y: 552, w: 17, h: 123 } },
      { name: "Hero Photo", kind: "image", file: "hero-leaf.jpg", rect: { x: 522, y: 438, w: 632, h: 237 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "1040 × 206",
        box: { left: "2.667%", top: "32%", width: "86.667%", height: "30.519%" },
        crop: { width: "115.385%", left: "-3.077%", top: "-104.854%" },
      },
      {
        decision: 2,
        label: "Credentials Strip",
        pin: "ps-t",
        size: "716 × 60",
        box: { left: "3%", top: "20.741%", width: "59.667%", height: "8.889%" },
        crop: { width: "167.598%", left: "-5.028%", top: "-233.333%" },
      },
      {
        decision: 3,
        label: "Two Next Steps",
        pin: "ps-t",
        size: "324 × 78",
        box: { left: "2.833%", top: "81.63%", width: "27%", height: "11.556%" },
        crop: { width: "370.37%", left: "-10.494%", top: "-706.41%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Big Firm, Said Personally",
        text: "“National-level expertise, hands-on partners & personal attention.” The last words turn to a blue italic with an orange underline, so the promise lands on the people, not the size.",
      },
      {
        where: "The Credentials Strip",
        title: "Proof Above The Promise",
        text: "A thin ruled strip reads “16 offices across 8 states” and “Best ETF Auditor 2026” above the headline, so a fund or a large company sees the firm’s reach before any sales line.",
      },
      {
        where: "The Two Buttons",
        title: "Two Ways To Start",
        text: "“Explore our services” is a solid dark button for visitors still comparing firms. “Talk to a partner” sits beside it as a quiet link for anyone ready to speak to a person.",
      },
    ],
  },
  fullPage: { screen: cohenPage, screenAlt: "Full Cohen & Co homepage" },
  result: {
    title: ["A Website That", "Feels Like Advice."],
    text: "The new site gives Cohen & Co a calm first impression, proof of scale up front and a direct way to reach a partner.",
    scene: cohenSceneIso,
    sceneAlt: "Cohen & Co pages shown in a perspective layout",
  },
  next: {
    slug: "scrubby-dubby-doo",
    name: "Scrubby Dubby Doo",
    line: "Booking Never Out Of Reach.",
    text: "A playful voice and bright photography, with the booking button never out of reach.",
  },
};
