// Every page the site links to, in one place. Most follow the design canvas's "Naxified Website" artboards;
// the two legal pages (privacy, terms) have no artboard and follow the inner pages' design.
export const ROUTES = {
  home: "/",
  services: "/services",
  projects: "/projects",
  caseStudy: {
    gpa: "/projects/gpa-llp",
  },
  reviews: "/reviews",
  about: "/about",
  contact: "/contact",
  partners: "/partners",
  privacy: "/privacy-policy",
  terms: "/terms-of-use",
  service: {
    uiUx: "/services/website-ui-ux-design",
    development: "/services/website-development",
    ecommerce: "/services/ecommerce-development",
    brand: "/services/brand-identity-design",
    seo: "/services/seo",
    automation: "/services/ai-automation",
  },
} as const;
