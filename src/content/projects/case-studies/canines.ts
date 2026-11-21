import type { CaseStudy } from "@/content/projects/caseStudies";
import caninesHero from "@/assets/case-studies/canines/hero.webp";
import caninesHeroBackdrop from "@/assets/case-studies/canines/hero-backdrop.webp";
import caninesSceneFramed from "@/assets/case-studies/canines/scene-framed.webp";
import caninesSceneIso from "@/assets/case-studies/canines/scene-iso.webp";
import caninesPage from "@/assets/projects/canines.webp";

// The Cleaning Canines case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const caninesCaseStudy: CaseStudy = {
  slug: "cleaning-canines",
  name: "Cleaning Canines",
  description:
    "How Naxified designed a website for Cleaning Canines, a mobile dog groomer near Melbourne, that answers service area and booking on the first screen.",
  title: "Bringing Calm Grooming",
  accent: "To The Driveway.",
  lead: "Cleaning Canines is a mobile dog grooming service on the Mornington Peninsula and in South East Melbourne. We designed a website that answers where they go and how to book on the very first screen.",
  facts: [
    { label: "Client", value: "Cleaning Canines" },
    { label: "Industry", value: "Mobile Pet Grooming" },
    { label: "Location", value: "Mornington Peninsula, Melbourne" },
    { label: "Services", value: "Website Design" },
  ],
  scene: caninesSceneFramed,
  sceneAlt: "Cleaning Canines homepage design on a desktop screen",
  brief: {
    title: ["Answer Where,", "Then Answer How."],
    text: "Mobile groomers lose visitors who cannot tell if the van reaches their street or how to book it. The site had to settle both questions at once and show that nervous dogs are in safe hands.",
  },
  approach: {
    title: ["Lead With Calm,", "Follow With Detail."],
    text: "We opened with a warm photo, the service area and one pink enquiry button, then laid out services, packages and prices in clear cards further down. The founder’s dog training background runs through the page as the reason to trust the team.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Cleaning Canines homepage says where it goes, offers one way to book and answers a nervous owner’s worries. Hover a decision to find it on the page.",
    path: ["Cleaning Canines", "Homepage", "Desktop"],
    screen: caninesHero,
    screenAlt: "The Cleaning Canines homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 755,
    backdrop: caninesHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 755 } },
      { name: "Top Bar", kind: "shape", rect: { x: 0, y: 0, w: 1200, h: 35 } },
      { name: "Logo", kind: "image", file: "cleaning-canines-logo.svg", rect: { x: 101, y: 47, w: 95, h: 46 } },
      { name: "Menu", kind: "text", rect: { x: 317, y: 61, w: 385, h: 22 } },
      { name: "Phone Number", kind: "text", rect: { x: 819, y: 49, w: 131, h: 41 } },
      { name: "Enquire Now Button", kind: "shape", rect: { x: 961, y: 47, w: 142, h: 50 } },
      { name: "Service Area", kind: "text", rect: { x: 99, y: 199, w: 301, h: 22 } },
      { name: "Headline", kind: "text", rect: { x: 100, y: 244, w: 285, h: 58 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 99, y: 302, w: 394, h: 58 } },
      { name: "Headline, Line 3", kind: "text", rect: { x: 100, y: 360, w: 317, h: 58 } },
      { name: "Intro", kind: "text", rect: { x: 98, y: 434, w: 418, h: 74 } },
      { name: "Enquire Button", kind: "shape", rect: { x: 98, y: 534, w: 154, h: 51 } },
      { name: "Packages Button", kind: "shape", rect: { x: 258, y: 534, w: 168, h: 52 } },
      { name: "Divider", kind: "text", rect: { x: 98, y: 617, w: 537, h: 7 } },
      { name: "Trust Points", kind: "text", rect: { x: 98, y: 641, w: 471, h: 30 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Area And Promise",
        pin: "ps-t",
        size: "424 × 240",
        box: { left: "7.167%", top: "24.901%", width: "35.333%", height: "31.788%" },
        crop: { width: "283.019%", left: "-20.283%", top: "-78.333%" },
      },
      {
        decision: 2,
        label: "Enquire Now",
        pin: "ps-t",
        size: "352 × 76",
        box: { left: "7.167%", top: "69.139%", width: "29.333%", height: "10.066%" },
        crop: { width: "340.909%", left: "-24.432%", top: "-686.842%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "164 × 66",
        box: { left: "79.167%", top: "5.033%", width: "13.667%", height: "8.742%" },
        crop: { width: "731.707%", left: "-579.268%", top: "-57.576%" },
      },
      {
        decision: 3,
        label: "Trust Points",
        pin: "ps-t",
        size: "494 × 52",
        box: { left: "7.167%", top: "83.444%", width: "41.167%", height: "6.887%" },
        crop: { width: "242.915%", left: "-17.409%", top: "-1211.538%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Where And What, At Once",
        text: "“Mornington Peninsula & South East Melbourne” sits right above “Mobile dog grooming, right at your door.”, so owners know in one glance that the van comes to them.",
      },
      {
        where: "The Enquiry Buttons",
        title: "One Pink Path To Book",
        text: "“Enquire now” is the same pink button in the header and in the hero, with “See packages” beside it for owners who want to compare prices first.",
      },
      {
        where: "The Trust Points",
        title: "Calm Before The Call",
        text: "“Trainer-founded”, “Fear-free handling” and “Eco-friendly & vegan” sit under the buttons, answering a nervous owner’s worries before they enquire.",
      },
    ],
  },
  fullPage: { screen: caninesPage, screenAlt: "Full Cleaning Canines homepage" },
  result: {
    title: ["A Website That", "Settles Nerves."],
    text: "The new site gives Cleaning Canines a calm first impression, its service area and booking on the first screen and clear packages for owners ready to choose.",
    scene: caninesSceneIso,
    sceneAlt: "Cleaning Canines pages shown in a perspective layout",
  },
  next: {
    slug: "pet-beauty-mobile",
    name: "Pet Beauty Mobile",
    line: "Photos That Do The Selling.",
    text: "Before and after photos do the selling, with one booking action repeated down the page.",
  },
};
