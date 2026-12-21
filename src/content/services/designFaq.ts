import type { FaqItem } from "@/content/home/faq";

// "Questions About Website Design." on the Website UI/UX Design page, from its artboard. Rendered as the accordion
// and, word for word, as the page's FAQPage structured data (SEO audit, 21 Dec 2026).
export const WEBSITE_DESIGN_FAQ: FaqItem[] = [
  {
    question: "What is the difference between website design and UI/UX?",
    answer:
      "UI/UX is the thinking: who visits, what they need and the path they take. Website design is how that looks on every page. We do both in one project, so the strategy and the screens never drift apart.",
  },
  {
    question: "How is the price set?",
    answer:
      "Every project has one fixed price, agreed after the first call. It depends on how many pages you need and what they have to do. You see the full price and the list of files before any work starts.",
  },
  {
    question: "Will the design work on phones?",
    answer: "Yes. We design desktop, tablet and mobile layouts for every key page, so each screen size is considered, not squeezed.",
  },
  {
    question: "Can you redesign our site without losing what works?",
    answer: "Yes. We start with an audit of your current site, keep what performs and fix what confuses visitors.",
  },
  {
    question: "Can another developer build our design?",
    answer: "Yes. You get organized Figma files with a design system and specs. Or we build it, so nothing gets lost between design and code.",
  },
];
