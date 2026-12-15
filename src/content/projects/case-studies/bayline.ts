import type { CaseStudy } from "@/content/projects/caseStudies";
import baylineHero from "@/assets/case-studies/bayline/hero.webp";
import baylineHeroBackdrop from "@/assets/case-studies/bayline/hero-backdrop.webp";
import baylineSceneFramed from "@/assets/case-studies/bayline/scene-framed.webp";
import baylineSceneIso from "@/assets/case-studies/bayline/scene-iso.webp";
import baylinePage from "@/assets/projects/bayline.webp";

// The Bayline Massage & Bodywork case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const baylineCaseStudy: CaseStudy = {
  slug: "bayline-massage-and-bodywork",
  name: "Bayline Massage & Bodywork",
  description:
    "A concept homepage Naxified designed for Bayline Massage & Bodywork, a fictional one-therapist studio on Kent Island, with booking on the hero.",
  title: "A One-Room Studio",
  accent: "Booked From The Hero.",
  lead: "Bayline Massage & Bodywork is a fictional one-therapist massage studio on Kent Island, Maryland, made up for this concept. We designed a homepage that feels unhurried and lets a client book without leaving the first screen.",
  facts: [
    { label: "Client", value: "Bayline Massage & Bodywork (Fictional)" },
    { label: "Industry", value: "Massage Concept" },
    { label: "Location", value: "Kent Island, Maryland" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: baylineSceneFramed,
  sceneAlt: "Bayline Massage & Bodywork concept homepage design on a desktop screen",
  brief: {
    title: ["Feel Calm,", "Book Fast."],
    text: "A massage site has to feel restful, but busy clients want to book in seconds. The page had to do both without either getting in the way.",
  },
  approach: {
    title: ["Put The Booking", "On The Photo."],
    text: "We kept the headline and copy short and soft, and placed a booking bar along the bottom of the hero: treatment, length, price and the first opening, with one button.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Bayline homepage sets the mood, shows its reviews and puts booking on the photo. Hover a decision to find it on the page.",
    path: ["Bayline Massage & Bodywork", "Homepage", "Desktop"],
    screen: baylineHero,
    screenAlt: "The Bayline Massage & Bodywork homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 747,
    backdrop: baylineHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "bayline-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 747 } },
      { name: "Logo", kind: "image", file: "bayline-logo.svg", rect: { x: 80, y: 43, w: 66, h: 20 } },
      { name: "Menu", kind: "text", rect: { x: 262, y: 33, w: 393, h: 40 } },
      { name: "Phone", kind: "text", rect: { x: 862, y: 43, w: 88, h: 20 } },
      { name: "Book A Session Button", kind: "shape", rect: { x: 974, y: 35, w: 146, h: 37 } },
      { name: "Reviews", kind: "shape", rect: { x: 825, y: 118, w: 303, h: 72 } },
      { name: "Headline", kind: "text", rect: { x: 80, y: 247, w: 750, h: 163 } },
      { name: "Intro", kind: "text", rect: { x: 80, y: 433, w: 367, h: 45 } },
      { name: "Booking Bar", kind: "shape", rect: { x: 70, y: 629, w: 1060, h: 101 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "770 × 252",
        box: { left: "5.833%", top: "31.727%", width: "64.167%", height: "33.735%" },
        crop: { width: "155.844%", left: "-9.091%", top: "-94.048%" },
      },
      {
        decision: 2,
        label: "Booking Bar",
        pin: "ps-t",
        size: "1060 × 101",
        box: { left: "5.833%", top: "84.203%", width: "88.333%", height: "13.521%" },
        crop: { width: "113.208%", left: "-6.604%", top: "-622.772%" },
      },
      {
        decision: 3,
        label: "Reviews",
        pin: "ps-l",
        size: "303 × 72",
        box: { left: "68.75%", top: "15.797%", width: "25.25%", height: "9.639%" },
        crop: { width: "396.04%", left: "-272.277%", top: "-163.889%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Unhurried, In Two Lines",
        text: "“Unhurried Massage By The Bay” sits on a close photo of hands at work, with one line about one therapist, one quiet room and an hour that is entirely yours.",
      },
      {
        where: "The Booking Bar",
        title: "Book Without Scrolling",
        text: "Treatment, length, price and the first opening sit in one bar across the photo, so a client can pick Swedish Relaxation, 60 minutes, $95, and press “Book Now”.",
      },
      {
        where: "The Reviews",
        title: "Proof Near The Menu",
        text: "4.9 on Google from 212 reviews and 5.0 on Facebook sit in a small chip near the header, where a first-time client looks.",
      },
    ],
  },
  fullPage: { screen: baylinePage, screenAlt: "Full Bayline Massage & Bodywork concept homepage" },
  result: {
    title: ["A Studio That Feels", "Like The Hour Itself."],
    text: "The concept keeps the mood of a quiet room and still lets a client book in one bar on the first screen.",
    scene: baylineSceneIso,
    sceneAlt: "Bayline Massage & Bodywork concept pages shown in a perspective layout",
  },
  next: {
    slug: "marlow-family-counseling",
    name: "Marlow Family Counseling",
    line: "That Asks Who It Is For.",
    text: "One question, “Who are you here for?”, splits kids, teens, couples and families on the first screen.",
  },
};
