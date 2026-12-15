import type { CaseStudy } from "@/content/projects/caseStudies";
import hollisHero from "@/assets/case-studies/hollis/hero.webp";
import hollisHeroBackdrop from "@/assets/case-studies/hollis/hero-backdrop.webp";
import hollisSceneFramed from "@/assets/case-studies/hollis/scene-framed.webp";
import hollisSceneIso from "@/assets/case-studies/hollis/scene-iso.webp";
import hollisPage from "@/assets/projects/hollis.webp";

// The Hollis House Wellness case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const hollisCaseStudy: CaseStudy = {
  slug: "hollis-house-wellness",
  name: "Hollis House Wellness",
  description:
    "A concept homepage Naxified designed for Hollis House Wellness, a fictional spa in an 18th-century house in Guilford, with booking on the photo.",
  title: "A Historic Spa",
  accent: "Booked In One Bar.",
  lead: "Hollis House Wellness is a fictional wellness house on the Guilford Green in Connecticut, made up for this concept. We designed an elegant homepage that keeps the quiet of an old house and still books in one bar.",
  facts: [
    { label: "Client", value: "Hollis House Wellness (Fictional)" },
    { label: "Industry", value: "Wellness Spa Concept" },
    { label: "Location", value: "Guilford, Connecticut" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: hollisSceneFramed,
  sceneAlt: "Hollis House Wellness concept homepage design on a desktop screen",
  brief: {
    title: ["Elegant, But", "Never In The Way."],
    text: "A spa site should feel like a retreat, but guests still want to see the price and book quickly. The page had to do both.",
  },
  approach: {
    title: ["Quiet Type,", "Clear Booking."],
    text: "We used a refined serif headline, kept the menu out of sight behind one button and put a booking bar with treatment, duration and price on the photo.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Hollis homepage shows its reviews, sets a calm mood and lets a guest book on the photo. Hover a decision to find it on the page.",
    path: ["Hollis House Wellness", "Homepage", "Desktop"],
    screen: hollisHero,
    screenAlt: "The Hollis House Wellness homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 800,
    backdrop: hollisHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hollis-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 800 } },
      { name: "Logo", kind: "image", file: "hollis-logo.svg", rect: { x: 80, y: 32, w: 57, h: 17 } },
      { name: "Menu", kind: "text", rect: { x: 537, y: 28, w: 128, h: 23 } },
      { name: "Get In Touch Button", kind: "shape", rect: { x: 1001, y: 22, w: 119, h: 35 } },
      { name: "Quiet Header", kind: "shape", rect: { x: 70, y: 13, w: 1060, h: 65 } },
      { name: "Eyebrow", kind: "text", rect: { x: 80, y: 159, w: 550, h: 18 } },
      { name: "Headline", kind: "text", rect: { x: 80, y: 200, w: 550, h: 111 } },
      { name: "Intro", kind: "text", rect: { x: 80, y: 329, w: 367, h: 45 } },
      { name: "Booking Bar", kind: "shape", rect: { x: 519, y: 577, w: 611, h: 103 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "570 × 235",
        box: { left: "5.833%", top: "18.625%", width: "47.5%", height: "29.375%" },
        crop: { width: "210.526%", left: "-12.281%", top: "-63.404%" },
      },
      {
        decision: 2,
        label: "Booking Bar",
        pin: "ps-t",
        size: "611 × 103",
        box: { left: "43.25%", top: "72.125%", width: "50.917%", height: "12.875%" },
        crop: { width: "196.399%", left: "-84.943%", top: "-560.194%" },
      },
      {
        decision: 3,
        label: "Quiet Header",
        pin: "ps-l",
        size: "1060 × 65",
        box: { left: "5.833%", top: "1.625%", width: "88.333%", height: "8.125%" },
        crop: { width: "113.208%", left: "-6.604%", top: "-20%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Reviews, Then Calm",
        text: "4.9 on Google from 412 reviews and 5.0 on Facebook sit above “Leave The Day Behind. Find Your Calm.”, set in a refined serif.",
      },
      {
        where: "The Booking Bar",
        title: "Book On The Photo",
        text: "A bar on the photo offers a Botanical Facial, 60 minutes, $115, with “Book Now”, so a guest can book without opening a menu.",
      },
      {
        where: "The Header",
        title: "Almost Nothing On Top",
        text: "A menu button, the name in the centre and “Get In Touch” are all the header holds, so the photo and the mood lead.",
      },
    ],
  },
  fullPage: { screen: hollisPage, screenAlt: "Full Hollis House Wellness concept homepage" },
  result: {
    title: ["A Retreat", "With A Book Button."],
    text: "The concept keeps the elegance of an old house and makes booking a facial a one-bar job.",
    scene: hollisSceneIso,
    sceneAlt: "Hollis House Wellness concept pages shown in a perspective layout",
  },
  next: {
    slug: "delmar-nutrition-co",
    name: "Delmar Nutrition Co.",
    line: "With Results On Show.",
    text: "Two result cards float on the photo and a free 20-minute call sits under the headline with the ratings.",
  },
};
