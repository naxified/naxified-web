import type { FaqItem } from "@/content/home/faq";

// "Questions About E-commerce." on the E-commerce Development page, from its artboard. Rendered as the accordion
// and, word for word, as the page's FAQPage structured data (SEO audit, 21 Dec 2026).
export const ECOMMERCE_FAQ: FaqItem[] = [
  {
    question: "Which platform is best for our store?",
    answer:
      "Shopify suits most stores. WooCommerce is a good fit for content-heavy brands, and a custom build for complex catalogs. We recommend one after the first call.",
  },
  {
    question: "Can you move our store from another platform?",
    answer: "Yes. We move products, customers and order history where the platform allows, and redirect every old URL to its new page.",
  },
  { question: "Can you add our products for us?", answer: "Yes. We can load your catalog, or set up a few products and train you to add the rest." },
  {
    question: "How long does a store take?",
    answer: "It depends on the platform and the size of your catalog. You get a timeline on day one and an update every week.",
  },
  {
    question: "How is the price set?",
    answer:
      "One fixed price, agreed after the first call. It depends on the platform, the size of your catalog and what the store needs to do. You see the full price before any work starts.",
  },
  {
    question: "Do we own the store and its accounts?",
    answer: "Yes. The store, domain and hosting or Shopify plan are set up in your name, with full admin access for your team.",
  },
  {
    question: "Will the store be ready for Google?",
    answer:
      "Yes. Product and collection pages get clear titles, descriptions and clean URLs. To grow search traffic over time, pair the store with our SEO service.",
  },
  { question: "Will the store work well on phones?", answer: "Yes. We design mobile pages first, because that is where many shoppers browse and buy." },
  { question: "Do you help after launch?", answer: "Yes. We stay available for fixes, updates, new products and new features whenever you need them." },
];
