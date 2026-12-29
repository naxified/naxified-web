// The contact form's choices, from the "Contact Us" artboard.

// What a visitor can ask for, any number of them.
export const CONTACT_SERVICES = [
  "Brand Identity Design",
  "Website Design",
  "Website Development",
  "E-commerce Development",
  "SEO & AEO",
  "AI Automation",
  "Not Sure Yet",
] as const;

// How a link names the service the visitor is asking about: /contact?service=seo opens the form with it chosen
// (contactFor in src/lib/contactLink.ts).
export const CONTACT_SERVICE_KEYS = {
  brand: "Brand Identity Design",
  design: "Website Design",
  development: "Website Development",
  ecommerce: "E-commerce Development",
  seo: "SEO & AEO",
  automation: "AI Automation",
} as const satisfies Record<string, (typeof CONTACT_SERVICES)[number]>;

// The budget ranges, one of them or none.
export const CONTACT_BUDGETS = ["Under $2,000", "$2,000 to $5,000", "$5,000 to $10,000", "$10,000 and up", "Not sure yet"] as const;
