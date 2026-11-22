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
  },
  {
    key: "brand",
    slug: slugOf(ROUTES.service.brand),
    name: "Brand Identity Design",
    title: "Brand Identity Design",
    description:
      "Logo, colors, type and voice that make your business look established, with brand guidelines anyone can follow and every file named and ready.",
  },
  {
    key: "development",
    slug: slugOf(ROUTES.service.development),
    name: "Website Development",
    title: "Website Development",
    description:
      "Websites built on the platform that fits how you work, from WordPress and Webflow to custom Next.js, handed over fast, secure and easy to update.",
  },
  {
    key: "seo",
    slug: slugOf(ROUTES.service.seo),
    name: "Search Engine Optimization",
    title: "SEO Services",
    description:
      "Technical fixes, pages built around what your buyers search and authority that moves you up on Google, with a plain-English report every month.",
  },
  {
    key: "ecommerce",
    slug: slugOf(ROUTES.service.ecommerce),
    name: "E-commerce Development",
    title: "E-commerce Website Development",
    description:
      "Online stores that are easy to shop and easy to run: a new store, a redesign or a move to Shopify or WooCommerce, with checkout tested before launch.",
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
