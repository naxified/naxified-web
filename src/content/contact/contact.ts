import type { StaticImageData } from "next/image";
import flagBd from "@/assets/flags/bd.svg";
import flagUs from "@/assets/flags/us.svg";
import type { FaqItem } from "@/content/home/faq";

// The contact page's offices and questions, from the "Contact Us" artboard (the form's choices are in ./form).

export type Office = {
  country: string;
  flag: StaticImageData;
  city: string;
  line: string;
  address: string;
  // the same address in parts, for the PostalAddress in the contact page's structured data (local search)
  postal: { street?: string; locality: string; region: string; country: string };
  mapUrl: string;
  // the IANA zone the office's live clock shows
  timeZone: string;
};

export const OFFICES: Office[] = [
  {
    country: "United States",
    flag: flagUs,
    city: "Decatur",
    line: "Georgia, USA",
    address: "3136 Pheasant Dr., Decatur, GA, USA",
    postal: { street: "3136 Pheasant Dr.", locality: "Decatur", region: "GA", country: "US" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=3136+Pheasant+Dr%2C+Decatur%2C+GA",
    timeZone: "America/New_York",
  },
  {
    country: "Bangladesh",
    flag: flagBd,
    city: "Noakhali",
    line: "Our design and development studio",
    address: "Sonaimuri, Noakhali, Bangladesh",
    postal: { locality: "Sonaimuri", region: "Noakhali", country: "BD" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sonaimuri%2C+Noakhali%2C+Bangladesh",
    timeZone: "Asia/Dhaka",
  },
];

export const CONTACT_FAQ: FaqItem[] = [
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the services, the scope and the features you need. After a short call we send a fixed quote, so you know the full price before work starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Brand and website projects usually take a few weeks from approved scope to launch. SEO and automation keep improving month by month. You get a timeline on day one and updates every week.",
  },
  {
    question: "Which platform should we build on?",
    answer:
      "It depends on who will run the site. WordPress, Webflow or Framer suit teams that edit often, Shopify suits e-commerce, and custom Next.js suits products and complex builds.",
  },
  {
    question: "Can you improve what we already have?",
    answer:
      "Yes. We audit your brand, website, search visibility and lead handling, keep what works and fix the rest. Every old address is redirected, to protect your search rankings.",
  },
  {
    question: "Do you work with clients outside the US?",
    answer: "Yes. We have worked with clients in the USA, UK, Canada, Australia, Ireland and the UAE, and we schedule calls in your business hours.",
  },
  {
    question: "Will we own everything you make?",
    answer: "Yes. Once the project is paid, the brand files, website, code, content and design files are yours.",
  },
];
