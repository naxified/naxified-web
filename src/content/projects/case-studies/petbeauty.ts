import type { CaseStudy } from "@/content/projects/caseStudies";
import petbeautyHero from "@/assets/case-studies/petbeauty/hero.webp";
import petbeautyHeroBackdrop from "@/assets/case-studies/petbeauty/hero-backdrop.webp";
import petbeautySceneFramed from "@/assets/case-studies/petbeauty/scene-framed.webp";
import petbeautySceneIso from "@/assets/case-studies/petbeauty/scene-iso.webp";
import petbeautyPage from "@/assets/projects/petbeauty.webp";

// The Pet Beauty Mobile case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const petbeautyCaseStudy: CaseStudy = {
  slug: "pet-beauty-mobile",
  name: "Pet Beauty Mobile",
  description:
    "How Naxified designed a website for Pet Beauty Mobile, a mobile dog groomer in Walnut Creek and the Bay Area, where real photos do the selling.",
  title: "Letting The Results",
  accent: "Do The Selling.",
  lead: "Pet Beauty Mobile is a mobile dog grooming service in Walnut Creek and across the Bay Area, California. We designed a website where real photos do the selling and one booking action repeats down the page.",
  facts: [
    { label: "Client", value: "Pet Beauty Mobile" },
    { label: "Industry", value: "Mobile Pet Grooming" },
    { label: "Location", value: "Walnut Creek, California" },
    { label: "Services", value: "Website Design" },
  ],
  scene: petbeautySceneFramed,
  sceneAlt: "Pet Beauty Mobile homepage design on a desktop screen",
  brief: {
    title: ["Prove The Care", "Before The Booking."],
    text: "Owners hand their dog to a groomer they have never met. The site had to show real dogs, real groomers and real reviews, then make booking the obvious next step.",
  },
  approach: {
    title: ["Show The Dogs,", "Repeat The Ask."],
    text: "We filled the page with real photos, from the pink van to named groomers and before and after shots, and kept the copy warm and direct. One pink booking button returns through the page, so the next step always looks the same.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Pet Beauty homepage shows the van at the door, offers one way to book and answers where it goes. Hover a decision to find it on the page.",
    path: ["Pet Beauty Mobile", "Homepage", "Desktop"],
    screen: petbeautyHero,
    screenAlt: "The Pet Beauty Mobile homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 760,
    backdrop: petbeautyHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 760 } },
      { name: "Header Bar", kind: "shape", rect: { x: 89, y: 15, w: 1022, h: 67 } },
      { name: "Logo", kind: "image", file: "pet-beauty-logo.png", rect: { x: 100, y: 27, w: 167, h: 48 } },
      { name: "Menu", kind: "text", rect: { x: 322, y: 41, w: 461, h: 19 } },
      { name: "Phone Number", kind: "text", rect: { x: 840, y: 40, w: 119, h: 19 } },
      { name: "Book A Groom Button", kind: "shape", rect: { x: 970, y: 23, w: 132, h: 49 } },
      { name: "Service Area Pill", kind: "shape", rect: { x: 88, y: 258, w: 250, h: 37 } },
      { name: "Headline", kind: "text", rect: { x: 91, y: 322, w: 388, h: 67 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 90, y: 389, w: 523, h: 63 } },
      { name: "Headline, Line 3", kind: "text", rect: { x: 90, y: 452, w: 363, h: 68 } },
      { name: "Intro", kind: "text", rect: { x: 88, y: 539, w: 470, h: 75 } },
      { name: "Booking Button", kind: "shape", rect: { x: 88, y: 640, w: 186, h: 57 } },
      { name: "Call Button", kind: "shape", rect: { x: 279, y: 640, w: 266, h: 59 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "550 × 220",
        box: { left: "6.333%", top: "41.053%", width: "45.833%", height: "28.947%" },
        crop: { width: "218.182%", left: "-13.818%", top: "-141.818%" },
      },
      {
        decision: 2,
        label: "Book A Groom",
        pin: "ps-tr",
        size: "482 × 82",
        box: { left: "6.333%", top: "82.632%", width: "40.167%", height: "10.789%" },
        crop: { width: "248.963%", left: "-15.768%", top: "-765.854%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "154 × 66",
        box: { left: "79.833%", top: "1.842%", width: "12.833%", height: "8.684%" },
        crop: { width: "779.221%", left: "-622.078%", top: "-21.212%" },
      },
      {
        decision: 3,
        label: "Service Area",
        pin: "ps-t",
        size: "274 × 58",
        box: { left: "6.333%", top: "32.632%", width: "22.833%", height: "7.632%" },
        crop: { width: "437.956%", left: "-27.737%", top: "-427.586%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Van Is The Proof",
        text: "“Premium dog grooming, parked at your door.” sits beside a photo of the real pink van and its groomer, so the promise and the proof arrive together.",
      },
      {
        where: "The Booking Buttons",
        title: "One Pink Button To Book",
        text: "“Book a groom” is the same pink button in the header and in the hero, with “Call or text (510) 837-4602” beside it for owners who want to ask first.",
      },
      {
        where: "The Service Area Pill",
        title: "Coverage Answered First",
        text: "A small pill reads “Walnut Creek & 60+ Bay Area cities” above the headline, so visitors outside Walnut Creek know the van still reaches them.",
      },
    ],
  },
  fullPage: { screen: petbeautyPage, screenAlt: "Full Pet Beauty Mobile homepage" },
  result: {
    title: ["A Website That", "Shows The Difference."],
    text: "The new site gives Pet Beauty a bright first impression, real proof in every section and a booking action that is never far away.",
    scene: petbeautySceneIso,
    sceneAlt: "Pet Beauty Mobile pages shown in a perspective layout",
  },
  next: {
    slug: "morrow-coffee-roasters",
    name: "Morrow Coffee Roasters",
    line: "From The First Screen.",
    text: "Freshness is the reason to buy. The roast date leads the story, and the house blend is on sale before the first scroll.",
  },
};
