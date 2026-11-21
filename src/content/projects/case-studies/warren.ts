import type { CaseStudy } from "@/content/projects/caseStudies";
import warrenHero from "@/assets/case-studies/warren/hero.webp";
import warrenHeroBackdrop from "@/assets/case-studies/warren/hero-backdrop.webp";
import warrenSceneFramed from "@/assets/case-studies/warren/scene-framed.webp";
import warrenSceneIso from "@/assets/case-studies/warren/scene-iso.webp";
import warrenPage from "@/assets/projects/warren.webp";

// The Warren Averett case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const warrenCaseStudy: CaseStudy = {
  slug: "warren-averett",
  name: "Warren Averett",
  description:
    "How Naxified designed a website for Warren Averett, an accounting and advisory firm across the Southeast, that gives every type of client their own way in.",
  title: "Giving A Large Firm",
  accent: "A Door For Everyone.",
  lead: "Warren Averett is a CPA and advisory firm working across the Southeast. We designed a website that lets businesses, families and future hires each find their own way in from the first screen.",
  facts: [
    { label: "Client", value: "Warren Averett" },
    { label: "Industry", value: "Accounting And Advisory" },
    { label: "Location", value: "Alabama, Georgia And Florida" },
    { label: "Services", value: "Website Design" },
  ],
  scene: warrenSceneFramed,
  sceneAlt: "Warren Averett homepage design on a desktop screen",
  brief: {
    title: ["Feel Personal,", "Even At Scale."],
    text: "A large firm serves very different people: business owners, families planning their wealth and accountants looking for a career. The site had to show the firm’s size and reach without making any of them search for the part meant for them.",
  },
  approach: {
    title: ["Sort Visitors Before", "They Scroll."],
    text: "We split industries and services in the navigation and put three audience doors along the bottom of the hero, so each visitor picks a path in one click. The proof of size, from the national ranking to the team count, sits around the headline instead of in a separate page.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Warren Averett homepage makes a promise, opens a door for each kind of client and backs it with the firm’s size. Hover a decision to find it on the page.",
    path: ["Warren Averett", "Homepage", "Desktop"],
    screen: warrenHero,
    screenAlt: "The Warren Averett homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 762,
    backdrop: warrenHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 762 } },
      { name: "Check Icon", kind: "image", file: "check-icon.svg", rect: { x: 17, y: 7, w: 22, h: 22 } },
      { name: "Ranking", kind: "text", rect: { x: 42, y: 9, w: 192, h: 19 } },
      { name: "Top Links", kind: "text", rect: { x: 828, y: 10, w: 258, h: 20 } },
      { name: "Phone Number", kind: "text", rect: { x: 1102, y: 9, w: 82, h: 17 } },
      { name: "Logo", kind: "image", file: "warren-averett-logo.svg", rect: { x: 30, y: 49, w: 120, h: 41 } },
      { name: "Menu", kind: "text", rect: { x: 322, y: 61, w: 462, h: 22 } },
      { name: "Search Button", kind: "shape", rect: { x: 954, y: 44, w: 50, h: 50 } },
      { name: "Talk To An Advisor Button", kind: "shape", rect: { x: 1005, y: 44, w: 178, h: 50 } },
      { name: "Team Badge", kind: "shape", rect: { x: 844, y: 130, w: 326, h: 64 } },
      { name: "Eyebrow", kind: "shape", rect: { x: 55, y: 191, w: 242, h: 34 } },
      { name: "Headline", kind: "text", rect: { x: 56, y: 250, w: 558, h: 98 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 58, y: 356, w: 388, h: 46 } },
      { name: "Intro", kind: "text", rect: { x: 54, y: 429, w: 470, h: 122 } },
      { name: "Talk To An Advisor Button", kind: "shape", rect: { x: 55, y: 567, w: 194, h: 57 } },
      { name: "Phone Icon", kind: "image", file: "phone-icon.svg", rect: { x: 264, y: 571, w: 50, h: 50 } },
      { name: "Call Us", kind: "text", rect: { x: 319, y: 576, w: 104, h: 38 } },
      { name: "Businesses Card", kind: "shape", rect: { x: 28, y: 669, w: 378, h: 72 } },
      { name: "Families Card", kind: "shape", rect: { x: 411, y: 669, w: 378, h: 71 } },
      { name: "Careers Card", kind: "shape", rect: { x: 794, y: 669, w: 378, h: 71 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "586 × 178",
        box: { left: "3.5%", top: "31.234%", width: "48.833%", height: "23.36%" },
        crop: { width: "204.778%", left: "-7.167%", top: "-133.708%" },
      },
      {
        decision: 2,
        label: "Three Doors",
        pin: "ps-t",
        size: "1164 × 94",
        box: { left: "1.5%", top: "86.352%", width: "97%", height: "12.336%" },
        crop: { width: "103.093%", left: "-1.546%", top: "-700%" },
      },
      {
        decision: 3,
        label: "Firm Size",
        pin: "ps-t",
        size: "350 × 86",
        box: { left: "69.333%", top: "15.748%", width: "29.167%", height: "11.286%" },
        crop: { width: "342.857%", left: "-237.714%", top: "-139.535%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "236 × 32",
        box: { left: "0.667%", top: "0.262%", width: "19.667%", height: "4.199%" },
        crop: { width: "508.475%", left: "-3.39%", top: "-6.25%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Client’s Goals First",
        text: "“Advisory and Accounting Firm Focused on Your Business’s Goals.” The last words turn bright blue, so the line ends on the visitor’s business rather than on the firm.",
      },
      {
        where: "The Audience Cards",
        title: "A Door For Each Visitor",
        text: "“For businesses”, “For individuals & families” and “For your career” sit side by side along the bottom of the hero, so every visitor finds the path meant for them in one click.",
      },
      {
        where: "The Team Badge",
        title: "Size You Can See",
        text: "“750+ professionals on your side across the Southeast” floats over the photo, and “Ranked a Top 50 CPA firm in the U.S.” opens the page, so a large firm reads as both proven and close to home.",
      },
    ],
  },
  fullPage: { screen: warrenPage, screenAlt: "Full Warren Averett homepage" },
  result: {
    title: ["A Website That", "Finds Every Client."],
    text: "The new site gives Warren Averett a confident first impression, a clear door for each audience and proof of its size right where visitors decide.",
    scene: warrenSceneIso,
    sceneAlt: "Warren Averett pages shown in a perspective layout",
  },
  next: {
    slug: "dr-arpin-khostegyan-dds",
    name: "Dr. Arpin Khostegyan DDS",
    line: "The Doctor Leads The Page.",
    text: "The doctor leads the page, with booking and insurance answers placed before the treatments.",
  },
};
