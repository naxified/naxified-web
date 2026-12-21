// Contact details and profiles, used by the header, footer, calls to action and the JSON-LD.
// Change a number or a link here and every place on the site follows.
export const SITE = {
  name: "Naxified",
  legalName: "Naxified LLC",
  tagline: "Design, Build & Growth",
  description:
    "We help startups and growing businesses stand out and win more customers online, with branding, web design, development, SEO and AI automation.",
  email: "hello@naxified.com",
  phone: "+1 478 654 9481",
  links: {
    email: "mailto:hello@naxified.com",
    phone: "tel:+14786549481",
    whatsapp: "https://wa.me/14786549481?text=Hi%20Habib%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20project.",
    bookCall: "https://cal.com/heyhabib/naxified",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/naxified",
    instagram: "https://www.instagram.com/naxified_agency/",
    // the page's own address (the share link it replaced redirected here), so search engines match it (SEO audit, 21 Dec)
    facebook: "https://www.facebook.com/profile.php?id=100076249264352",
    dribbble: "https://dribbble.com/Habibullah_Mahmud",
    // Not on the design yet: the profile links are still placeholders there.
    behance: "",
    clutch: "",
  },
  // Directory listings of Naxified that are not on the design: named only in the structured data's sameAs, so search
  // engines and AI answers tie them to the company (SEO audit, 21 Dec).
  listings: {
    goodfirms: "https://www.goodfirms.co/company/naxified",
  },
  // the founder as About names him; "Habib" is how the pages and calls to action speak of him
  founder: { name: "Habibullah Mahmud", alternateName: "Habib", jobTitle: "Founder & CEO" },
  areaServed: ["United States", "United Kingdom", "Canada", "Australia", "Ireland", "United Arab Emirates"],
} as const;
