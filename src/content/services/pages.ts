import { ROUTES } from "@/lib/routes";

// The service pages built so far, from the service artboards on the design canvas: each one's address, its page
// title and its description for search and sharing. Answer Engine Optimization and AI Automation follow when their
// artboards are ready.
export type ServicePage = {
  key: "uiUx" | "brand" | "development" | "seo" | "ecommerce";
  slug: string;
  name: string;
  title: string;
  description: string;
  // the banner: the heading, its accent line and the lead, from the artboard's banner
  hero: { title: string; accent: string; lead: string };
};

const slugOf = (path: string) => path.replace(`${ROUTES.services}/`, "");

export const SERVICE_PAGES: ServicePage[] = [
  {
    key: "uiUx",
    slug: slugOf(ROUTES.service.uiUx),
    name: "Website UI/UX Design",
    title: "Website UI/UX Design",
    description:
      "Strategy first, screens second. Naxified plans the structure and designs every page in Figma around what your visitors need to take the next step.",
    hero: {
      title: "Website UI/UX Design",
      accent: "Made To Stand Out.",
      lead: "Strategy first, screens second. We plan the structure, map the path and design every page around one question: what does this visitor need to\n                see to take the next step?",
    },
  },
  {
    key: "brand",
    slug: slugOf(ROUTES.service.brand),
    name: "Brand Identity Design",
    title: "Brand Identity Design",
    description:
      "Logo, colors, type and voice that make your business look established, with brand guidelines anyone can follow and every file named and ready.",
    hero: {
      title: "Brand Identity Design",
      accent: "Built To Be Remembered.",
      lead: "We design the logo, colors, type and voice that make your business look like it has been doing this for years, then turn them into rules anyone\n                can follow.",
    },
  },
  {
    key: "development",
    slug: slugOf(ROUTES.service.development),
    name: "Website Development",
    title: "Website Development",
    description:
      "Websites built on the platform that fits how you work, from WordPress and Webflow to custom Next.js, handed over fast, secure and easy to update.",
    hero: {
      title: "Website Development",
      accent: "Services.",
      lead: "We build on the platform that fits how you work, from WordPress and Webflow to custom Next.js, and hand it over fast, secure and easy to update.",
    },
  },
  {
    key: "seo",
    slug: slugOf(ROUTES.service.seo),
    name: "Search Engine Optimization",
    title: "SEO Services",
    description:
      "Technical fixes, pages built around what your buyers search and authority that moves you up on Google, with a plain-English report every month.",
    hero: {
      title: "Search Engine",
      accent: "Optimization.",
      lead: "We fix what holds your site back, build pages around what your buyers search and earn the authority that moves you up, with a clear report every\n                month.",
    },
  },
  {
    key: "ecommerce",
    slug: slugOf(ROUTES.service.ecommerce),
    name: "E-commerce Development",
    title: "E-commerce Website Development",
    description:
      "Online stores that are easy to shop and easy to run: a new store, a redesign or a move to Shopify or WooCommerce, with checkout tested before launch.",
    hero: {
      title: "E-commerce Website",
      accent: "Development.",
      lead: "We design and build online stores that are easy to shop and easy to run. A new store, a redesign or a move to a better platform, with checkout\n                tested before launch.",
    },
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
