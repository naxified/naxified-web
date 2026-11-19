import type { FaqItem } from "@/content/home/faq";
import { SITE } from "@/content/site";

// schema.org graphs for the Home page. Everything here must also be visible on the page:
// search engines (and AI answer engines) ignore or penalise markup the visitor cannot see.

type Thing = Record<string, unknown>;

export function organizationJsonLd(origin: string): Thing {
  const sameAs = Object.values(SITE.social).filter(Boolean);
  return {
    "@type": "ProfessionalService",
    "@id": `${origin}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${origin}/`,
    logo: `${origin}/brand/naxified-horizontal-fullcolor.svg`,
    image: `${origin}/opengraph-image.jpg`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone.replace(/\s/g, ""),
    founder: { "@type": "Person", name: SITE.founder },
    areaServed: SITE.areaServed.map((name) => ({ "@type": "Country", name })),
    knowsAbout: [
      "Website UI/UX Design",
      "Website Development",
      "E-commerce Development",
      "Brand Identity Design",
      "SEO",
      "Answer Engine Optimization",
      "AI Automation",
    ],
    sameAs,
  };
}

export function websiteJsonLd(origin: string): Thing {
  return {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: `${origin}/`,
    name: SITE.name,
    publisher: { "@id": `${origin}/#organization` },
    inLanguage: "en",
  };
}

export function faqJsonLd(items: FaqItem[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// The breadcrumb a page shows, as schema.org BreadcrumbList. Paths are site-relative ("/services").
export function breadcrumbJsonLd(origin: string, trail: ReadonlyArray<{ name: string; path: string }>): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: `${origin}${step.path === "/" ? "/" : step.path}`,
    })),
  };
}

export function graph(...things: Thing[]) {
  return { "@context": "https://schema.org", "@graph": things };
}

// JSON inside <script> must not be able to close the tag: escape "<" so "</script>" in any string stays inert.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
