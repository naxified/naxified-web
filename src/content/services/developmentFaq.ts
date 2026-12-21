import type { FaqItem } from "@/content/home/faq";

// "Questions About Development." on the Website Development page, from its artboard. Rendered as the accordion and,
// word for word, as the page's FAQPage structured data (SEO audit, 21 Dec 2026).
export const DEVELOPMENT_FAQ: FaqItem[] = [
  {
    question: "Which platform should we build on?",
    answer:
      "It depends on who will run the site. WordPress, Webflow or Framer suit teams that edit often, Shopify or WooCommerce suit stores, and custom Next.js suits products and complex builds.",
  },
  {
    question: "Can you build from a design we already have?",
    answer: "Yes. We build from Figma or other design files and flag anything that needs a decision before we start.",
  },
  {
    question: "Will we lose our Google rankings in a rebuild?",
    answer: "Not if the move is planned. Every old URL is mapped to its new page with a 301 redirect, and page metadata is carried over before launch.",
  },
  {
    question: "Can our team edit the site without a developer?",
    answer: "Yes. The CMS is set up around how your team works, and we train you with a walkthrough and a guide you keep.",
  },
  { question: "Do you handle hosting and domains?", answer: "We set up hosting, the domain and SSL on accounts in your name, so you stay in full control." },
  { question: "Do you help after launch?", answer: "Yes. We stay available for fixes, updates and new features after your site goes live." },
];
