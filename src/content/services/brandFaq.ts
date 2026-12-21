import type { FaqItem } from "@/content/home/faq";

// "Questions About Brand Identity." on the Brand Identity Design page, from its artboard. Rendered as the accordion
// and, word for word, as the page's FAQPage structured data (SEO audit, 21 Dec 2026).
export const BRAND_FAQ: FaqItem[] = [
  {
    question: "What is the difference between a logo and a brand identity?",
    answer:
      "A logo is one mark. A brand identity is the full system around it: logo versions, colors, type, voice and the rules for using them, so everything you make looks like one company.",
  },
  {
    question: "How many logo directions will we see?",
    answer: "Two to three distinct directions, each shown on real applications, then we refine the one you choose.",
  },
  {
    question: "How is the price set?",
    answer:
      "Every project has one fixed price, agreed after the first call. It depends on how much you need, from a logo suite to full guidelines and launch files. You see the full price before any work starts.",
  },
  {
    question: "Can you refresh our logo instead of starting over?",
    answer: "Yes. If your logo has recognition worth keeping, we refine it and build the missing system around it.",
  },
  { question: "Do we own the logo and files?", answer: "Yes. Once the project is paid, the logo, source files and guidelines are yours." },
  {
    question: "What do you need from us to start?",
    answer: "A short call, a few brands you like and dislike, and any logo files or materials you already have. We take it from there.",
  },
  { question: "Can the website launch with the new brand?", answer: "Yes. Brand and website projects often run together, so both launch on the same day." },
];
