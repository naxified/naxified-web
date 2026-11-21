import type { CaseStudy } from "@/content/projects/caseStudies";
import arpinHero from "@/assets/case-studies/arpin/hero.webp";
import arpinHeroBackdrop from "@/assets/case-studies/arpin/hero-backdrop.webp";
import arpinSceneFramed from "@/assets/case-studies/arpin/scene-framed.webp";
import arpinSceneIso from "@/assets/case-studies/arpin/scene-iso.webp";
import arpinPage from "@/assets/projects/arpin.webp";

// The Dr. Arpin Khostegyan DDS case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const arpinCaseStudy: CaseStudy = {
  slug: "dr-arpin-khostegyan-dds",
  name: "Dr. Arpin Khostegyan DDS",
  description:
    "How Naxified designed a website for Dr. Arpin Khostegyan DDS, a family dental practice in Woodland Hills, that puts the doctor first and booking one click away.",
  title: "Putting The Dentist",
  accent: "In Front Of The Practice.",
  lead: "Dr. Arpin Khostegyan DDS is a family, cosmetic and preventive dental practice in Woodland Hills. We designed a website where the doctor leads the page and booking a visit is never more than one click away.",
  facts: [
    { label: "Client", value: "Dr. Arpin Khostegyan DDS" },
    { label: "Industry", value: "Dental Practice" },
    { label: "Location", value: "Woodland Hills, California" },
    { label: "Services", value: "Website Design" },
  ],
  scene: arpinSceneFramed,
  sceneAlt: "Dr. Arpin Khostegyan DDS homepage design on a desktop screen",
  brief: {
    title: ["Feel Gentle,", "Look Trusted."],
    text: "Patients choose a dentist on trust and on how calm the first visit feels. The site had to introduce the doctor, show her care is gentle and make booking or calling the obvious next step.",
  },
  approach: {
    title: ["Lead With The Person", "Behind The Chair."],
    text: "We built the first screen around Dr. Arpin herself: a real photo of her at work, her name and training in a card, and the treatments she offers right below it. Booking and the phone number sit beside the promise, so patients can act the moment they feel ready.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Dr. Arpin homepage makes a promise, introduces the doctor and offers two ways to book. Hover a decision to find it on the page.",
    path: ["Dr. Arpin Khostegyan DDS", "Homepage", "Desktop"],
    screen: arpinHero,
    screenAlt: "The Dr. Arpin Khostegyan DDS homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 712,
    backdrop: arpinHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 712 } },
      { name: "Logo", kind: "image", file: "arpin-logo.svg", rect: { x: 42, y: 37, w: 150, h: 28 } },
      { name: "Menu", kind: "shape", rect: { x: 377, y: 29, w: 461, h: 43 } },
      { name: "Book A Visit Button", kind: "shape", rect: { x: 1023, y: 28, w: 138, h: 46 } },
      { name: "Rating Pill", kind: "shape", rect: { x: 56, y: 295, w: 262, h: 28 } },
      { name: "Headline", kind: "text", rect: { x: 56, y: 350, w: 490, h: 60 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 57, y: 420, w: 814, h: 66 } },
      { name: "Intro", kind: "text", rect: { x: 56, y: 516, w: 432, h: 74 } },
      { name: "Book A Visit Button", kind: "shape", rect: { x: 56, y: 617, w: 155, h: 53 } },
      { name: "Phone Button", kind: "shape", rect: { x: 217, y: 617, w: 171, h: 53 } },
      { name: "Doctor Card", kind: "shape", rect: { x: 856, y: 519, w: 305, h: 87 } },
      { name: "Treatment Tags", kind: "shape", rect: { x: 856, y: 612, w: 256, h: 33 } },
      { name: "Treatment Tags, Row 2", kind: "shape", rect: { x: 856, y: 647, w: 256, h: 33 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "840 × 160",
        box: { left: "3.667%", top: "47.472%", width: "70%", height: "22.472%" },
        crop: { width: "142.857%", left: "-5.238%", top: "-211.25%" },
      },
      {
        decision: 2,
        label: "Doctor Card",
        pin: "ps-t",
        size: "330 × 186",
        box: { left: "70.333%", top: "71.208%", width: "27.5%", height: "26.124%" },
        crop: { width: "363.636%", left: "-255.758%", top: "-272.581%" },
      },
      {
        decision: 3,
        label: "Booking Buttons",
        pin: "ps-t",
        size: "356 × 77",
        box: { left: "3.667%", top: "84.972%", width: "29.667%", height: "10.815%" },
        crop: { width: "337.079%", left: "-12.36%", top: "-785.714%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "162 × 66",
        box: { left: "84.25%", top: "2.528%", width: "13.5%", height: "9.27%" },
        crop: { width: "740.741%", left: "-624.074%", top: "-27.273%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Promise Patients Feel",
        text: "“The best tooth is the one you were born with.” In large, calm type over a real photo of the doctor at work, it tells patients this practice saves before it treats.",
      },
      {
        where: "The Doctor Card",
        title: "The Doctor, Not A Logo",
        text: "“Dr. Arpin Khostegyan, Founder, D.D.S. Trained at UCLA & USC” sits in its own card with her photo, and the treatments she offers line up right below it, from “Cleanings” to “Root canals”.",
      },
      {
        where: "The Booking Buttons",
        title: "Book Or Call, Your Choice",
        text: "“Book a visit” sits beside the phone number “(818) 914-5552” under the intro, and again at the top right of the menu, so nervous patients can pick the way they prefer to reach out.",
      },
    ],
  },
  fullPage: { screen: arpinPage, screenAlt: "Full Dr. Arpin Khostegyan DDS homepage" },
  result: {
    title: ["A Website That", "Feels Like A Visit."],
    text: "The new site gives Dr. Arpin a warm first impression, puts her and her training at the center and keeps booking one click away on every screen.",
    scene: arpinSceneIso,
    sceneAlt: "Dr. Arpin Khostegyan DDS pages shown in a perspective layout",
  },
  next: {
    slug: "staffing-service-usa",
    name: "Staffing Service USA",
    line: "One Agency, Two Doors.",
    text: "Employers and job seekers each get their own button, with the history and review score in a strip below.",
  },
};
