import type { CaseStudy } from "@/content/projects/caseStudies";
import caymanHero from "@/assets/case-studies/cayman/hero.webp";
import caymanHeroBackdrop from "@/assets/case-studies/cayman/hero-backdrop.webp";
import caymanSceneFramed from "@/assets/case-studies/cayman/scene-framed.webp";
import caymanSceneIso from "@/assets/case-studies/cayman/scene-iso.webp";
import caymanPage from "@/assets/projects/cayman.webp";

// The Cayman Exquisite Excursions case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const caymanCaseStudy: CaseStudy = {
  slug: "cayman-exquisite-excursions",
  name: "Cayman Exquisite Excursions",
  description:
    "How Naxified designed a website for Cayman Exquisite Excursions, a locally owned tour company on Grand Cayman, that starts the booking right in the hero.",
  title: "Booking An Island Tour",
  accent: "Before The Scroll.",
  lead: "Cayman Exquisite Excursions runs small-group and private island tours on Grand Cayman, planned around a visitor’s time ashore. We designed a website that lets visitors start booking from the first screen.",
  facts: [
    { label: "Client", value: "Cayman Exquisite Excursions" },
    { label: "Industry", value: "Tours And Travel" },
    { label: "Location", value: "Grand Cayman, Cayman Islands" },
    { label: "Services", value: "Website Design" },
  ],
  scene: caymanSceneFramed,
  sceneAlt: "Cayman Exquisite Excursions homepage design on a desktop screen",
  brief: {
    title: ["Short Time Ashore,", "No Time To Waste."],
    text: "Cruise visitors arrive with limited time on the island and little patience for searching. The site had to show the experience, earn trust in a local operator and make booking quick.",
  },
  approach: {
    title: ["Put The Booking", "Where The Eye Lands."],
    text: "We placed a full booking bar inside the hero, over the aerial photo, with the promises that matter to cruise passengers right under it. The tours, timing and guides follow below for anyone who wants to read first.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Cayman Exquisite Excursions homepage sells a local guide, opens the booking and settles the cruise visitor’s worry. Hover a decision to find it on the page.",
    path: ["Cayman Exquisite Excursions", "Homepage", "Desktop"],
    screen: caymanHero,
    screenAlt: "The Cayman Exquisite Excursions homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 735,
    backdrop: caymanHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 735 } },
      { name: "Logo", kind: "image", file: "cayman-logo.png", rect: { x: 78, y: 11, w: 198, h: 46 } },
      { name: "Menu", kind: "text", rect: { x: 353, y: 26, w: 448, h: 20 } },
      { name: "Phone Number", kind: "text", rect: { x: 880, y: 24, w: 128, h: 20 } },
      { name: "Book A Tour Button", kind: "shape", rect: { x: 1018, y: 15, w: 104, h: 40 } },
      { name: "Divider", kind: "text", rect: { x: 0, y: 68, w: 1200, h: 5 } },
      { name: "Eyebrow", kind: "text", rect: { x: 77, y: 233, w: 227, h: 18 } },
      { name: "Headline", kind: "text", rect: { x: 79, y: 272, w: 555, h: 62 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 79, y: 334, w: 410, h: 54 } },
      { name: "Headline, Line 3", kind: "text", rect: { x: 79, y: 399, w: 534, h: 63 } },
      { name: "Intro", kind: "text", rect: { x: 78, y: 478, w: 452, h: 46 } },
      { name: "Ship Badge", kind: "image", file: "ship-badge.svg", rect: { x: 996, y: 395, w: 124, h: 125 } },
      { name: "Booking Bar", kind: "shape", rect: { x: 78, y: 571, w: 1044, h: 76 } },
      { name: "Trust Strip", kind: "shape", rect: { x: 78, y: 645, w: 1044, h: 42 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "586 × 250",
        box: { left: "5.333%", top: "30.204%", width: "48.833%", height: "34.014%" },
        crop: { width: "204.778%", left: "-10.922%", top: "-88.8%" },
      },
      {
        decision: 2,
        label: "Booking Bar",
        pin: "ps-t",
        size: "1068 × 138",
        box: { left: "5.5%", top: "76.327%", width: "89%", height: "18.776%" },
        crop: { width: "112.36%", left: "-6.18%", top: "-406.522%" },
      },
      {
        decision: 3,
        label: "Ship Badge",
        pin: "ps-l",
        size: "148 × 149",
        box: { left: "82%", top: "52.109%", width: "12.333%", height: "20.272%" },
        crop: { width: "810.811%", left: "-664.865%", top: "-257.047%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Guide, Not Just A Tour",
        text: "“See Grand Cayman with someone who grew up here.” Under “Grand Cayman · Locally owned”, the headline sells the guide as much as the island, which is what sets a local operator apart.",
      },
      {
        where: "The Booking Bar",
        title: "Booking Starts In The Hero",
        text: "“Tour type”, “Date”, “Time ashore” and “Guests” sit above the fold beside “Find tours”, and “Full refund if your ship can’t dock” sits right under the button, where a cruise visitor hesitates.",
      },
      {
        where: "The Ship Badge",
        title: "Made For Cruise Visitors",
        text: "The round badge reads “Back to your ship on time · Local guides”, so passengers on a port day see that the tour is planned around their ship.",
      },
    ],
  },
  fullPage: { screen: caymanPage, screenAlt: "Full Cayman Exquisite Excursions homepage" },
  result: {
    title: ["A Website That", "Books The Tour."],
    text: "The new site gives Cayman Exquisite Excursions a first screen that sells the island, answers the cruise visitor’s worry and starts the booking.",
    scene: caymanSceneIso,
    sceneAlt: "Cayman Exquisite Excursions pages shown in a perspective layout",
  },
  next: {
    slug: "grace-dental",
    name: "Grace Dental",
    line: "Big-City Skill, Small-Town Care.",
    text: "A two-part headline sets the promise, while the award, phone number and review score all sit inside the first screen.",
  },
};
