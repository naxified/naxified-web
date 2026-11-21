import type { CaseStudy } from "@/content/projects/caseStudies";
import graceHero from "@/assets/case-studies/grace/hero.webp";
import graceHeroBackdrop from "@/assets/case-studies/grace/hero-backdrop.webp";
import graceSceneFramed from "@/assets/case-studies/grace/scene-framed.webp";
import graceSceneIso from "@/assets/case-studies/grace/scene-iso.webp";
import gracePage from "@/assets/projects/grace.webp";

// The Grace Dental case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const graceCaseStudy: CaseStudy = {
  slug: "grace-dental",
  name: "Grace Dental",
  description:
    "How Naxified designed a website for Grace Dental, a dental practice in Framingham, Massachusetts, that pairs big-city skill with small-town warmth.",
  title: "Making A Dental Practice",
  accent: "Easy To Trust.",
  lead: "Grace Dental is a dental practice in Framingham, Massachusetts, offering implants, sedation and cosmetic work under one roof. We designed a website that pairs a warm promise with proof and an easy way to call.",
  facts: [
    { label: "Client", value: "Grace Dental" },
    { label: "Industry", value: "Dental Practice" },
    { label: "Location", value: "Framingham, Massachusetts" },
    { label: "Services", value: "Website Design" },
  ],
  scene: graceSceneFramed,
  sceneAlt: "Grace Dental homepage design on a desktop screen",
  brief: {
    title: ["Calm The Nerves,", "Show The Skill."],
    text: "Patients who have put off dental care need to feel welcome before they book. The site had to feel kind and judgment-free while showing the clinical depth behind implants and sedation.",
  },
  approach: {
    title: ["Warmth In The Words,", "Proof In The Details."],
    text: "We set the promise in two tones, bold for the skill and soft gold for the care, then placed an award, a review score and the phone number around it. Every reason to trust the practice is visible before the first scroll.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Grace Dental homepage makes a two-part promise, backs it with proof and keeps the phone number close. Hover a decision to find it on the page.",
    path: ["Grace Dental", "Homepage", "Desktop"],
    screen: graceHero,
    screenAlt: "The Grace Dental homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 766,
    backdrop: graceHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 766 } },
      { name: "Address", kind: "text", rect: { x: 98, y: 10, w: 300, h: 20 } },
      { name: "Utility Links", kind: "text", rect: { x: 727, y: 10, w: 375, h: 20 } },
      { name: "Divider", kind: "text", rect: { x: 64, y: 36, w: 1070, h: 5 } },
      { name: "Logo", kind: "image", file: "grace-dental-logo.svg", rect: { x: 98, y: 57, w: 168, h: 41 } },
      { name: "Menu", kind: "text", rect: { x: 329, y: 67, w: 472, h: 22 } },
      { name: "Phone Number", kind: "text", rect: { x: 863, y: 61, w: 109, h: 32 } },
      { name: "Book A Visit Button", kind: "shape", rect: { x: 983, y: 57, w: 119, h: 41 } },
      { name: "Eyebrow", kind: "shape", rect: { x: 98, y: 265, w: 227, h: 35 } },
      { name: "Headline", kind: "text", rect: { x: 100, y: 326, w: 530, h: 72 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 100, y: 398, w: 480, h: 56 } },
      { name: "Intro", kind: "text", rect: { x: 98, y: 487, w: 530, h: 75 } },
      { name: "Consultation Button", kind: "shape", rect: { x: 98, y: 589, w: 215, h: 52 } },
      { name: "Phone Button", kind: "shape", rect: { x: 319, y: 589, w: 171, h: 52 } },
      { name: "Award Card", kind: "shape", rect: { x: 849, y: 532, w: 253, h: 108 } },
      { name: "Rating", kind: "shape", rect: { x: 0, y: 686, w: 350, h: 80 } },
      { name: "Implant Feature", kind: "shape", rect: { x: 350, y: 686, w: 250, h: 80 } },
      { name: "Sedation Feature", kind: "shape", rect: { x: 600, y: 686, w: 250, h: 80 } },
      { name: "In-House Feature", kind: "shape", rect: { x: 850, y: 686, w: 350, h: 80 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "560 × 154",
        box: { left: "7.167%", top: "40.731%", width: "46.667%", height: "20.104%" },
        crop: { width: "214.286%", left: "-15.357%", top: "-202.597%" },
      },
      {
        decision: 2,
        label: "Award Card",
        pin: "ps-t",
        size: "278 × 132",
        box: { left: "69.667%", top: "67.885%", width: "23.167%", height: "17.232%" },
        crop: { width: "431.655%", left: "-300.719%", top: "-393.939%" },
      },
      {
        decision: 2,
        pin: "ps-t",
        size: "186 × 62",
        box: { left: "7.167%", top: "90.992%", width: "15.5%", height: "8.094%" },
        crop: { width: "645.161%", left: "-46.237%", top: "-1124.194%" },
      },
      {
        decision: 3,
        label: "Phone Number",
        pin: "ps-t",
        size: "194 × 74",
        box: { left: "25.667%", top: "75.457%", width: "16.167%", height: "9.661%" },
        crop: { width: "618.557%", left: "-158.763%", top: "-781.081%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "128 × 48",
        box: { left: "71%", top: "6.919%", width: "10.667%", height: "6.266%" },
        crop: { width: "937.5%", left: "-665.625%", top: "-110.417%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Promise In Two Tones",
        text: "“Big-city dentistry,” in bold white, then “small-town care.” in a lighter, soft gold. One line speaks to skill, the other to how it feels to be a patient here.",
      },
      {
        where: "The Award Card",
        title: "Proof Beside The Promise",
        text: "“Top Dentists 2022” from Boston Magazine sits in the hero, and “4.9” from “274 Google reviews” opens the strip below, so a nervous patient sees proof before scrolling.",
      },
      {
        where: "The Phone Number",
        title: "A Call Is Always Close",
        text: "“(508) 893-4820” is a button beside “Book your consultation” and again under “New patients” in the header, so anyone who would rather call never has to look for it.",
      },
    ],
  },
  fullPage: { screen: gracePage, screenAlt: "Full Grace Dental homepage" },
  result: {
    title: ["A Website That", "Makes The Call Easy."],
    text: "The new site gives Grace Dental a warm first impression, proof in plain sight and a phone number that is never more than a glance away.",
    scene: graceSceneIso,
    sceneAlt: "Grace Dental pages shown in a perspective layout",
  },
  next: {
    slug: "zeifmans",
    name: "Zeifmans",
    line: "Green Carries The Promise.",
    text: "A green accent carries the promise, and the firm’s awards and client count sit in a strip right under the hero.",
  },
};
