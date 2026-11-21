import type { CaseStudy } from "@/content/projects/caseStudies";
import zeifmansHero from "@/assets/case-studies/zeifmans/hero.webp";
import zeifmansHeroBackdrop from "@/assets/case-studies/zeifmans/hero-backdrop.webp";
import zeifmansSceneFramed from "@/assets/case-studies/zeifmans/scene-framed.webp";
import zeifmansSceneIso from "@/assets/case-studies/zeifmans/scene-iso.webp";
import zeifmansPage from "@/assets/projects/zeifmans.webp";

// The Zeifmans case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const zeifmansCaseStudy: CaseStudy = {
  slug: "zeifmans",
  name: "Zeifmans",
  description:
    "How Naxified designed a website for Zeifmans, an accounting firm in Toronto, Canada, that pairs a confident green promise with its awards and team.",
  title: "Giving An Accounting Firm",
  accent: "A Confident Voice.",
  lead: "Zeifmans is an accounting firm in Toronto that has advised owner-managed businesses, families and entrepreneurs since 1959. We designed a website that sounds as confident as the firm and shows its standing at a glance.",
  facts: [
    { label: "Client", value: "Zeifmans" },
    { label: "Industry", value: "Accounting" },
    { label: "Location", value: "Toronto, Canada" },
    { label: "Services", value: "Website Design" },
  ],
  scene: zeifmansSceneFramed,
  sceneAlt: "Zeifmans homepage design on a desktop screen",
  brief: {
    title: ["Show The Standing,", "Stay Personal."],
    text: "An established firm has to prove its size and reputation without losing the personal touch owner-managed businesses look for. The site had to do both before the first scroll.",
  },
  approach: {
    title: ["Let The Brand", "Do The Talking."],
    text: "We built the hero around a short, confident line that ends on the firm’s name in its own green, and framed the photo with its award and team size. A strip of recognitions right under the hero carries the proof further.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Zeifmans homepage ends its promise on the firm’s name, keeps one green next step and frames the photo with proof. Hover a decision to find it on the page.",
    path: ["Zeifmans", "Homepage", "Desktop"],
    screen: zeifmansHero,
    screenAlt: "The Zeifmans homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 740,
    backdrop: zeifmansHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 740 } },
      { name: "Logo", kind: "image", file: "zeifmans-logo.svg", rect: { x: 51, y: 17, w: 98, h: 40 } },
      { name: "Menu", kind: "shape", rect: { x: 209, y: 15, w: 484, h: 43 } },
      { name: "Phone Number", kind: "text", rect: { x: 754, y: 27, w: 106, h: 20 } },
      { name: "Client Login", kind: "text", rect: { x: 873, y: 27, w: 90, h: 20 } },
      { name: "Book A Consultation Button", kind: "shape", rect: { x: 976, y: 15, w: 172, h: 43 } },
      { name: "Award Badge", kind: "shape", rect: { x: 39, y: 99, w: 339, h: 35 } },
      { name: "Team Badge", kind: "shape", rect: { x: 855, y: 99, w: 307, h: 49 } },
      { name: "Headline", kind: "text", rect: { x: 45, y: 364, w: 843, h: 74 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 45, y: 438, w: 506, h: 60 } },
      { name: "Intro", kind: "text", rect: { x: 43, y: 535, w: 458, h: 93 } },
      { name: "Consultation Button", kind: "shape", rect: { x: 44, y: 653, w: 190, h: 49 } },
      { name: "Services Button", kind: "shape", rect: { x: 241, y: 653, w: 166, h: 49 } },
      { name: "Featured Insight Card", kind: "shape", rect: { x: 785, y: 583, w: 372, h: 119 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "870 × 160",
        box: { left: "2.667%", top: "47.297%", width: "72.5%", height: "21.622%" },
        crop: { width: "137.931%", left: "-3.678%", top: "-218.75%" },
      },
      {
        decision: 2,
        label: "Booking Button",
        pin: "ps-t",
        size: "214 × 73",
        box: { left: "2.667%", top: "86.622%", width: "17.833%", height: "9.865%" },
        crop: { width: "560.748%", left: "-14.953%", top: "-878.082%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "196 × 62",
        box: { left: "80.333%", top: "0.811%", width: "16.333%", height: "8.378%" },
        crop: { width: "612.245%", left: "-491.837%", top: "-9.677%" },
      },
      {
        decision: 3,
        label: "Proof Badges",
        pin: "ps-t",
        size: "363 × 57",
        box: { left: "2.25%", top: "11.892%", width: "30.25%", height: "7.703%" },
        crop: { width: "330.579%", left: "-7.438%", top: "-154.386%" },
      },
      {
        decision: 3,
        pin: "ps-t",
        size: "331 × 71",
        box: { left: "70.25%", top: "11.892%", width: "27.583%", height: "9.595%" },
        crop: { width: "362.538%", left: "-254.683%", top: "-123.944%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Promise Ends On The Name",
        text: "“Great ideas. Positive impact.” in white, then “That’s Zeifmans.” in the brand’s bright green, so the promise lands on the firm’s name in the same green as the booking button.",
      },
      {
        where: "The Booking Button",
        title: "One Green Next Step",
        text: "“Book a consultation” is the green button in the hero and the dark pill with a green arrow in the header, so the next step looks the same wherever the eye lands.",
      },
      {
        where: "The Proof Badges",
        title: "Credentials In The Corners",
        text: "“Top Accounting Services Provider in Canada · 2023” sits top left and “17 partners & principals” with “180+ professionals in Toronto” top right, framing the photo with proof of standing and size.",
      },
    ],
  },
  fullPage: { screen: zeifmansPage, screenAlt: "Full Zeifmans homepage" },
  result: {
    title: ["A Website That", "Sounds Like The Firm."],
    text: "The new site gives Zeifmans a confident first impression, a single green path to booking and its reputation in plain sight.",
    scene: zeifmansSceneIso,
    sceneAlt: "Zeifmans pages shown in a perspective layout",
  },
  next: {
    slug: "fluffy-puppy-mobile-salon",
    name: "Fluffy Puppy Mobile Salon",
    line: "The Van Is The Hero.",
    text: "The van is the hero because the van is the service. Booking and the rating sit under one short promise.",
  },
};
