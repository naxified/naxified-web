// Every page the site links to, in one place. Home, Services, About and Projects are built; the rest
// follow the design canvas's "Naxified Website" artboards and will land at these paths.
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
  service: {
    uiUx: "/services/website-ui-ux-design",
    development: "/services/website-development",
    ecommerce: "/services/ecommerce-development",
    brand: "/services/brand-identity-design",
    seo: "/services/seo",
    aeo: "/services/answer-engine-optimization",
    automation: "/services/ai-automation",
  },
} as const;
