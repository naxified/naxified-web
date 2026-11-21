import type { CaseStudy } from "@/content/projects/caseStudies";
import fluffyHero from "@/assets/case-studies/fluffy/hero.webp";
import fluffyHeroBackdrop from "@/assets/case-studies/fluffy/hero-backdrop.webp";
import fluffySceneFramed from "@/assets/case-studies/fluffy/scene-framed.webp";
import fluffySceneIso from "@/assets/case-studies/fluffy/scene-iso.webp";
import fluffyPage from "@/assets/projects/fluffy.webp";

// The Fluffy Puppy Mobile Salon case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const fluffyCaseStudy: CaseStudy = {
  slug: "fluffy-puppy-mobile-salon",
  name: "Fluffy Puppy Mobile Salon",
  description:
    "How Naxified designed a website for Fluffy Puppy Mobile Salon, a mobile dog groomer on Long Island, New York, that puts the van, the proof and booking first.",
  title: "Bringing The Salon",
  accent: "To The Driveway.",
  lead: "Fluffy Puppy Mobile Salon grooms dogs one on one in a mobile salon across Long Island, New York. We designed a website that shows the van, the groomer and the way to book before anyone scrolls.",
  facts: [
    { label: "Client", value: "Fluffy Puppy Mobile Salon" },
    { label: "Industry", value: "Mobile Pet Grooming" },
    { label: "Location", value: "Long Island, New York" },
    { label: "Services", value: "Website Design" },
  ],
  scene: fluffySceneFramed,
  sceneAlt: "Fluffy Puppy Mobile Salon homepage design on a desktop screen",
  brief: {
    title: ["Show The Service,", "Not Just Say It."],
    text: "A mobile groomer asks owners to trust a stranger with their dog at their own door. The site had to show who arrives, prove the care is gentle and make booking a spa day simple.",
  },
  approach: {
    title: ["Answer What Owners", "Worry About."],
    text: "We built the page around the questions a dog owner brings: who comes, is my dog safe, do you cover my area and how do I book. Real photos of the groomer and the van, reviews, the Long Island service areas and the booking form each answer one of them in turn.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Fluffy Puppy homepage makes a promise, shows the van that keeps it and puts proof and booking right under it. Hover a decision to find it on the page.",
    path: ["Fluffy Puppy Mobile Salon", "Homepage", "Desktop"],
    screen: fluffyHero,
    screenAlt: "The Fluffy Puppy Mobile Salon homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 680,
    backdrop: fluffyHeroBackdrop,
    layers: [
      { name: "Background", kind: "image", file: "hero-bg.png", rect: { x: 0, y: 0, w: 1200, h: 680 } },
      { name: "Logo", kind: "image", file: "fluffy-puppy-logo.svg", rect: { x: 184, y: 3, w: 188, h: 61 } },
      { name: "Menu", kind: "text", rect: { x: 436, y: 25, w: 277, h: 18 } },
      { name: "Phone Number", kind: "text", rect: { x: 786, y: 26, w: 89, h: 15 } },
      { name: "Book Now Button", kind: "shape", rect: { x: 883, y: 15, w: 108, h: 37 } },
      { name: "Eyebrow", kind: "text", rect: { x: 191, y: 140, w: 126, h: 20 } },
      { name: "Headline", kind: "text", rect: { x: 193, y: 177, w: 439, h: 40 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 191, y: 237, w: 289, h: 34 } },
      { name: "Intro", kind: "text", rect: { x: 191, y: 289, w: 427, h: 34 } },
      { name: "Client Rating", kind: "image", file: "client-rating.png", rect: { x: 193, y: 340, w: 177, h: 35 } },
      { name: "Certification Badge", kind: "image", file: "safe-certified-badge.png", rect: { x: 397, y: 342, w: 154, h: 36 } },
      { name: "Spa Day Button", kind: "shape", rect: { x: 192, y: 395, w: 185, h: 40 } },
      { name: "Services Button", kind: "shape", rect: { x: 391, y: 395, w: 165, h: 41 } },
      { name: "Van Photo", kind: "image", file: "van-photo.jpg", rect: { x: 677, y: 131, w: 339, h: 322 } },
      { name: "Groomer Photo", kind: "image", file: "groomer-photo.jpg", rect: { x: 909, y: 361, w: 156, h: 168 } },
      { name: "Section Heading", kind: "text", rect: { x: 191, y: 590, w: 341, h: 86 } },
      { name: "Packages Button", kind: "shape", rect: { x: 821, y: 611, w: 188, h: 39 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "466 × 155",
        box: { left: "14.833%", top: "18.676%", width: "38.833%", height: "22.794%" },
        crop: { width: "257.511%", left: "-38.197%", top: "-81.935%" },
      },
      {
        decision: 2,
        label: "The Van",
        pin: "ps-t",
        size: "414 × 422",
        box: { left: "55.333%", top: "17.647%", width: "34.5%", height: "62.059%" },
        crop: { width: "289.855%", left: "-160.386%", top: "-28.436%" },
      },
      {
        decision: 3,
        label: "Proof And Booking",
        pin: "ps-t",
        size: "388 × 118",
        box: { left: "15%", top: "48.529%", width: "32.333%", height: "17.353%" },
        crop: { width: "309.278%", left: "-46.392%", top: "-279.661%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "130 × 56",
        box: { left: "72.667%", top: "0.882%", width: "10.833%", height: "8.235%" },
        crop: { width: "923.077%", left: "-670.769%", top: "-10.714%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Whole Service In One Line",
        text: "“Stress-free” sits over “Mobile grooming at your door”, so the first line a visitor reads says what the service is, where it happens and how it feels for their dog.",
      },
      {
        where: "The Van Photo",
        title: "The Van Is The Service",
        text: "A groomer smiles from the window of the branded van, with a second photo of her beside a dog, so owners see exactly who and what will pull up at their home.",
      },
      {
        where: "The Proof Row",
        title: "Proof Right Above Booking",
        text: "“5.0” stars from “350+ Happy clients” and “S.A.F.E. Certified” sit directly above “Schedule My Dog’s Spa Day”, the same navy as “Book Now” in the menu, so the ask arrives with its reasons.",
      },
    ],
  },
  fullPage: { screen: fluffyPage, screenAlt: "Full Fluffy Puppy Mobile Salon homepage" },
  result: {
    title: ["A Website That", "Opens The Door."],
    text: "The new site gives Fluffy Puppy a warm first impression, one clear path to booking and proof placed where owners decide.",
    scene: fluffySceneIso,
    sceneAlt: "Fluffy Puppy Mobile Salon pages shown in a perspective layout",
  },
  next: {
    slug: "empowered-staffing",
    name: "Empowered Staffing",
    line: "One Switch, Two Audiences.",
    text: "A hiring or job-seeking switch sits above the headline, and a named client quote sits beside the photo.",
  },
};
