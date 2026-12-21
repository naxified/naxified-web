import type { FaqItem } from "@/content/home/faq";
import { SITE } from "@/content/site";

// schema.org graphs for the site's pages. Everything here must also be visible on the page:
// search engines (and AI answer engines) ignore or penalise markup the visitor cannot see.

type Thing = Record<string, unknown>;

export function organizationJsonLd(origin: string): Thing {
  const sameAs = [...Object.values(SITE.social), ...Object.values(SITE.listings)].filter(Boolean);
  return {
    "@type": "ProfessionalService",
    "@id": `${origin}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${origin}/`,
    // PNG: Bing and the social networks do not all read an SVG logo
    logo: `${origin}/brand/naxified-horizontal-fullcolor.png`,
    image: `${origin}/opengraph-image.jpg`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone.replace(/\s/g, ""),
    founder: { "@type": "Person", ...SITE.founder },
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

// A list the page shows (services, projects), as schema.org ItemList. A url only where the item links to a
// page that exists.
export function itemListJsonLd(name: string, items: ReadonlyArray<{ type: string; name: string; description?: string; url?: string }>): Thing {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": item.type, name: item.name, ...(item.description && { description: item.description }), ...(item.url && { url: item.url }) },
    })),
  };
}

// A case study page, as the work it shows: a CreativeWork by Naxified for the client.
export function caseStudyJsonLd(
  origin: string,
  study: { name: string; description: string; path: string; image: string; industry: string; location: string },
): Thing {
  return {
    "@type": "CreativeWork",
    "@id": `${origin}${study.path}#work`,
    name: `${study.name} Website Design`,
    headline: `${study.name} Case Study`,
    description: study.description,
    url: `${origin}${study.path}`,
    image: `${origin}${study.image}`,
    creator: { "@id": `${origin}/#organization`, "@type": "ProfessionalService", name: SITE.name },
    about: { "@type": "Organization", name: study.name, description: `${study.industry}, ${study.location}` },
    inLanguage: "en",
  };
}

// The About page: Naxified and the team the page shows, each person with the role on their card.
export function aboutPageJsonLd(origin: string, path: string, team: ReadonlyArray<{ name: string; role: string }>): Thing {
  return {
    "@type": "AboutPage",
    "@id": `${origin}${path}#page`,
    url: `${origin}${path}`,
    name: `About ${SITE.name}`,
    about: { "@id": `${origin}/#organization` },
    mainEntity: {
      "@id": `${origin}/#organization`,
      "@type": "ProfessionalService",
      name: SITE.name,
      foundingDate: "2020",
      employee: team.map((person) => ({ "@type": "Person", name: person.name, jobTitle: person.role })),
    },
  };
}

// The Contact page: the ways to reach Naxified the page shows, and its offices with their addresses.
type OfficeAddress = { city: string; postal: { street?: string; locality: string; region: string; country: string } };

function postalAddress({ postal }: OfficeAddress): Thing {
  return {
    "@type": "PostalAddress",
    ...(postal.street && { streetAddress: postal.street }),
    addressLocality: postal.locality,
    addressRegion: postal.region,
    addressCountry: postal.country,
  };
}

export function contactPageJsonLd(origin: string, path: string, offices: ReadonlyArray<OfficeAddress>): Thing {
  return {
    "@type": "ContactPage",
    "@id": `${origin}${path}#page`,
    url: `${origin}${path}`,
    name: `Contact ${SITE.name}`,
    about: { "@id": `${origin}/#organization` },
    mainEntity: {
      "@id": `${origin}/#organization`,
      "@type": "ProfessionalService",
      name: SITE.name,
      email: SITE.email,
      // one format on every page (E.164), as the Home markup writes it, so the number matches everywhere
      telephone: SITE.phone.replace(/\s/g, ""),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phone.replace(/\s/g, ""),
        availableLanguage: ["English", "Bengali"],
      },
      // the first office is the head office: its address is the business's, for local search (Google Maps)
      ...(offices[0] && { address: postalAddress(offices[0]) }),
      location: offices.map((office) => ({ "@type": "Place", name: office.city, address: postalAddress(office) })),
    },
  };
}

// A plain page with no richer type, such as the Privacy Policy and the Terms Of Use: its name, summary and the
// date it last changed, as the page shows them, published by Naxified on its website.
export function webPageJsonLd(origin: string, page: { path: string; name: string; description: string; dateModified: string }): Thing {
  return {
    "@type": "WebPage",
    "@id": `${origin}${page.path}#page`,
    url: `${origin}${page.path}`,
    name: page.name,
    description: page.description,
    dateModified: page.dateModified,
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": `${origin}/#organization` },
    inLanguage: "en",
  };
}

// A service page: the service Naxified provides, and who provides it.
export function serviceJsonLd(origin: string, service: { name: string; description: string; path: string }): Thing {
  return {
    "@type": "Service",
    "@id": `${origin}${service.path}#service`,
    url: `${origin}${service.path}`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider: { "@id": `${origin}/#organization` },
    areaServed: ["US", "GB", "CA", "AU", "IE", "AE"],
  };
}

export function graph(...things: Thing[]) {
  return { "@context": "https://schema.org", "@graph": things };
}

// JSON inside <script> must not be able to close the tag: escape "<" so "</script>" in any string stays inert.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
