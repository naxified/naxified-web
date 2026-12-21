import type { FaqItem } from "@/content/home/faq";
import { AUTOMATION_FAQ } from "@/content/services/automationFaq";
import { BRAND_FAQ } from "@/content/services/brandFaq";
import { WEBSITE_DESIGN_FAQ } from "@/content/services/designFaq";
import { DEVELOPMENT_FAQ } from "@/content/services/developmentFaq";
import { ECOMMERCE_FAQ } from "@/content/services/ecommerceFaq";
import { SEO_FAQ } from "@/content/services/seoFaq";
import { ROUTES } from "@/lib/routes";

// The service pages built so far, from the service artboards on the design canvas: each one's address, its page
// title and its description for search and sharing. SEO and AEO (answer engine optimization) are one service and
// one page, at the SEO address; the old AEO address redirects there (next.config.ts).
export type ServicePage = {
  key: "uiUx" | "brand" | "development" | "seo" | "ecommerce" | "automation";
  slug: string;
  name: string;
  title: string;
  description: string;
  // the questions the page shows, when they live in content, for its FAQPage structured data
  faq?: FaqItem[];
};

const slugOf = (path: string) => path.replace(`${ROUTES.services}/`, "");

export const SERVICE_PAGES: ServicePage[] = [
  {
    key: "uiUx",
    slug: slugOf(ROUTES.service.uiUx),
    name: "Website UI/UX Design",
    title: "Website UI/UX Design Services",
    description:
      "Strategy first, screens second. Naxified plans the structure and designs every page in Figma around what your visitors need to take the next step.",
    faq: WEBSITE_DESIGN_FAQ,
  },
  {
    key: "brand",
    slug: slugOf(ROUTES.service.brand),
    name: "Brand Identity Design",
    title: "Brand Identity & Logo Design Services",
    description:
      "Logo, colors, type and voice that make your business look established, with brand guidelines anyone can follow and every file named and ready.",
    faq: BRAND_FAQ,
  },
  {
    key: "development",
    slug: slugOf(ROUTES.service.development),
    name: "Website Development",
    title: "Website Development Services",
    description:
      "Websites built on the platform that fits how you work, from WordPress and Webflow to custom Next.js, handed over fast, secure and easy to update.",
    faq: DEVELOPMENT_FAQ,
  },
  {
    key: "seo",
    slug: slugOf(ROUTES.service.seo),
    name: "SEO & AEO",
    title: "SEO & AEO Services: Rank On Google & AI",
    description:
      "SEO and AEO in one plan: found on Google, on Google Maps and in AI answers from ChatGPT, Claude, Gemini and Perplexity, with one report a month.",
    faq: SEO_FAQ,
  },
  {
    key: "ecommerce",
    slug: slugOf(ROUTES.service.ecommerce),
    name: "E-commerce Development",
    title: "E-commerce Website Development",
    description:
      "Online stores that are easy to shop and easy to run: a new store, a redesign or a move to Shopify or WooCommerce, with checkout tested before launch.",
    faq: ECOMMERCE_FAQ,
  },
  {
    key: "automation",
    slug: slugOf(ROUTES.service.automation),
    name: "AI Automation",
    title: "AI Automation For Customer Journeys",
    description:
      "Your customer journey automated, from the first inquiry to the repeat booking. An AI assistant trained on your business answers, books and follows up.",
    faq: AUTOMATION_FAQ,
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
