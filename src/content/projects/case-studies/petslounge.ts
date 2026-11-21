import type { CaseStudy } from "@/content/projects/caseStudies";
import petsloungeHero from "@/assets/case-studies/petslounge/hero.webp";
import petsloungeHeroBackdrop from "@/assets/case-studies/petslounge/hero-backdrop.webp";
import petsloungeSceneFramed from "@/assets/case-studies/petslounge/scene-framed.webp";
import petsloungeSceneIso from "@/assets/case-studies/petslounge/scene-iso.webp";
import petsloungePage from "@/assets/projects/petslounge.webp";

// The Pets Lounge case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const petsloungeCaseStudy: CaseStudy = {
  slug: "pets-lounge",
  name: "Pets Lounge",
  description:
    "How Naxified designed a website for Pets Lounge, a pet grooming salon and pet supplies store in Dubai, that puts grooming and shopping on one clear path.",
  title: "Bringing A Salon And A Store",
  accent: "Under One Roof.",
  lead: "Pets Lounge is a pet grooming salon and pet supplies store in Dubai. We designed a website that lets busy pet owners book a groom or shop for supplies from the same first screen.",
  facts: [
    { label: "Client", value: "Pets Lounge" },
    { label: "Industry", value: "Pet Grooming" },
    { label: "Location", value: "Dubai, UAE" },
    { label: "Services", value: "Website Design" },
  ],
  scene: petsloungeSceneFramed,
  sceneAlt: "Pets Lounge homepage design on a desktop screen",
  brief: {
    title: ["Two Businesses,", "One Simple Visit."],
    text: "Pets Lounge grooms pets in its salon and mobile vans and also sells food, treats and supplies online. The site had to serve both without making a busy owner work out where to go.",
  },
  approach: {
    title: ["Give Each Errand", "Its Own Button."],
    text: "We wrote one headline that names both sides of the business and gave each its own button right below it. The header works like a store, with search and delivery terms up top, while booking a groom stays one pink button away on every screen.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Pets Lounge homepage names both sides of the business, gives each its own button and works like a store from the very top. Hover a decision to find it on the page.",
    path: ["Pets Lounge", "Homepage", "Desktop"],
    screen: petsloungeHero,
    screenAlt: "The Pets Lounge homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 740,
    backdrop: petsloungeHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 740 } },
      { name: "Delivery Note", kind: "text", rect: { x: 105, y: 7, w: 379, h: 18 } },
      { name: "Opening Hours", kind: "text", rect: { x: 867, y: 7, w: 120, h: 18 } },
      { name: "Phone Number", kind: "text", rect: { x: 1000, y: 7, w: 95, h: 18 } },
      { name: "Logo", kind: "image", file: "pets-lounge-logo.svg", rect: { x: 107, y: 48, w: 120, h: 31 } },
      { name: "Search Bar", kind: "shape", rect: { x: 247, y: 41, w: 576, h: 45 } },
      { name: "Account Button", kind: "shape", rect: { x: 843, y: 42, w: 42, h: 42 } },
      { name: "Cart Button", kind: "shape", rect: { x: 887, y: 42, w: 43, h: 42 } },
      { name: "Book Grooming Button", kind: "shape", rect: { x: 935, y: 40, w: 159, h: 50 } },
      { name: "Menu", kind: "text", rect: { x: 117, y: 104, w: 686, h: 20 } },
      { name: "Sale Tag", kind: "shape", rect: { x: 805, y: 103, w: 34, h: 20 } },
      { name: "Eyebrow", kind: "shape", rect: { x: 107, y: 291, w: 294, h: 35 } },
      { name: "Headline", kind: "text", rect: { x: 107, y: 354, w: 798, h: 66 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 107, y: 422, w: 792, h: 60 } },
      { name: "Intro", kind: "text", rect: { x: 105, y: 500, w: 436, h: 72 } },
      { name: "Book Grooming Button", kind: "shape", rect: { x: 106, y: 596, w: 178, h: 52 } },
      { name: "Shop Supplies Button", kind: "shape", rect: { x: 289, y: 596, w: 166, h: 50 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "822 × 152",
        box: { left: "7.833%", top: "46.216%", width: "68.5%", height: "20.541%" },
        crop: { width: "145.985%", left: "-11.436%", top: "-225%" },
      },
      {
        decision: 2,
        label: "Two Buttons",
        pin: "ps-t",
        size: "374 × 76",
        box: { left: "7.833%", top: "78.919%", width: "31.167%", height: "10.27%" },
        crop: { width: "320.856%", left: "-25.134%", top: "-768.421%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "180 × 66",
        box: { left: "77.083%", top: "4.324%", width: "15%", height: "8.919%" },
        crop: { width: "666.667%", left: "-513.889%", top: "-48.485%" },
      },
      {
        decision: 3,
        label: "Store Header",
        pin: "ps-l",
        size: "596 × 63",
        box: { left: "19.75%", top: "4.324%", width: "49.667%", height: "8.514%" },
        crop: { width: "201.342%", left: "-39.765%", top: "-50.794%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "398 × 28",
        box: { left: "8%", top: "0.27%", width: "33.167%", height: "3.784%" },
        crop: { width: "301.508%", left: "-24.121%", top: "-7.143%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Both Businesses In One Line",
        text: "“Expert grooming & premium pet supplies, all in one place.” The last words fade to a softer tone, so the line lands on the promise that one visit covers both.",
      },
      {
        where: "The Two Buttons",
        title: "One Button Per Errand",
        text: "“Book grooming” in bright pink sits beside “Shop pet supplies”, and the pink booking button repeats in the header, so owners pick their errand in one click and booking is never lost.",
      },
      {
        where: "The Header",
        title: "A Store From The First Line",
        text: "“Free delivery in Dubai over AED 100” runs across the top and “Search food, treats, brands…” fills the header, so shoppers can go straight to what their pet needs.",
      },
    ],
  },
  fullPage: { screen: petsloungePage, screenAlt: "Full Pets Lounge homepage" },
  result: {
    title: ["A Website That", "Does Both Jobs."],
    text: "The new site gives Pets Lounge one clear first screen for grooming and shopping, with booking always a single click away.",
    scene: petsloungeSceneIso,
    sceneAlt: "Pets Lounge pages shown in a perspective layout",
  },
  next: {
    slug: "cohen-and-co",
    name: "Cohen & Co",
    line: "Big Firm, Personal Voice.",
    text: "A calm editorial layout gives a large firm the feel of a trusted advisor.",
  },
};
