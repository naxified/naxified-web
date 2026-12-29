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
    facebook: "https://www.facebook.com/share/1BozuetwpQ/",
    dribbble: "https://dribbble.com/Habibullah_Mahmud",
    clutch: "https://clutch.co/profile/naxified",
    // Waiting on the client for this address. Until it is filled in here, its mark stands on the page as a plain mark
    // (profileLink in src/lib/profileLink.ts), never as a link that goes nowhere.
    behance: "" as string,
  },
  founder: "Habib",
  areaServed: ["United States", "United Kingdom", "Canada", "Australia", "Ireland", "United Arab Emirates"],
} as const;
