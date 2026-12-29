// Home FAQ. Rendered as the accordion and, word for word, as FAQPage structured data,
// so search engines and AI answers quote exactly what the page shows.
export type FaqItem = { question: string; answer: string };

export const HOME_FAQ: FaqItem[] = [
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the services, the scope and the features you need. After a short call we send a fixed quote, so you know the full price before work starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Brand and website projects usually take a few weeks from approved scope to launch. SEO and automation keep improving month by month. You get a timeline on day one and updates every week.",
  },
  {
    question: "Which platform should we build on?",
    answer:
      "It depends on who will run the site. WordPress, Webflow or Framer suit teams that edit often, Shopify suits e-commerce, and custom Next.js suits products and complex builds.",
  },
  {
    question: "Can you improve what we already have?",
    answer:
      "Yes. We audit your brand, website, search visibility and lead handling, keep what works and fix the rest. Every old address is redirected, to protect your search rankings.",
  },
  {
    question: "Do you work with clients outside the US?",
    answer: "Yes. We have worked with clients in the USA, UK, Canada, Australia, Ireland and the UAE, and we schedule calls in your business hours.",
  },
  {
    question: "Will we own everything you make?",
    answer: "Yes. Once the project is paid, the brand files, website, code, content and design files are yours.",
  },
];
