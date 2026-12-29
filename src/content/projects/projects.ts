import type { StaticImageData } from "next/image";
import projectAgg from "@/assets/projects/agg.webp";
import projectAlto from "@/assets/projects/alto.webp";
import projectArpin from "@/assets/projects/arpin.webp";
import projectCanines from "@/assets/projects/canines.webp";
import projectCayman from "@/assets/projects/cayman.webp";
import projectCohen from "@/assets/projects/cohen.webp";
import projectCulturefit from "@/assets/projects/culturefit.webp";
import projectEmpowered from "@/assets/projects/empowered.webp";
import projectFluffy from "@/assets/projects/fluffy.webp";
import projectGpa from "@/assets/projects/gpa.webp";
import projectGrace from "@/assets/projects/grace.webp";
import projectMorrow from "@/assets/projects/morrow.webp";
import projectNoble from "@/assets/projects/noble.webp";
import projectPetbeauty from "@/assets/projects/petbeauty.webp";
import projectPetslounge from "@/assets/projects/petslounge.webp";
import projectPrestige from "@/assets/projects/prestige.webp";
import projectScrubby from "@/assets/projects/scrubby.webp";
import projectSsusa from "@/assets/projects/ssusa.webp";
import projectTempo from "@/assets/projects/tempo.webp";
import projectWarren from "@/assets/projects/warren.webp";
import projectZeifmans from "@/assets/projects/zeifmans.webp";
import projectCalder from "@/assets/projects/calder.webp";
import projectEllery from "@/assets/projects/ellery.webp";
import projectWhitcomb from "@/assets/projects/whitcomb.webp";
import projectLangford from "@/assets/projects/langford.webp";
import projectAshcroft from "@/assets/projects/ashcroft.webp";
import projectThayer from "@/assets/projects/thayer.webp";
import projectTolliver from "@/assets/projects/tolliver.webp";
import projectHartwell from "@/assets/projects/hartwell.webp";
import projectBayline from "@/assets/projects/bayline.webp";
import projectMarlow from "@/assets/projects/marlow.webp";
import projectWhitcombe from "@/assets/projects/whitcombe.webp";
import projectAshford from "@/assets/projects/ashford.webp";
import projectLinden from "@/assets/projects/linden.webp";
import projectHollis from "@/assets/projects/hollis.webp";
import projectDelmar from "@/assets/projects/delmar.webp";
import projectBrennan from "@/assets/projects/brennan.webp";
import { ROUTES } from "@/lib/routes";

// The projects page: every website in the portfolio, filed by industry, in the order of the
// "Projects · Filterable Portfolio" artboard. The screen is the site's full homepage (1200px wide), which the
// card scrolls through on hover. Every project opens its own case study. The latest work, the E-commerce folder
// (Morrow, Alto, Tempo), comes first (asked by the client).
export type ProjectFolderId = "ecommerce" | "professional" | "staffing" | "healthcare" | "travel" | "pet" | "pools" | "wellness";

export type ProjectFolder = {
  id: ProjectFolderId;
  name: string;
  // what the folder holds, on its front
  line: string;
  // its name in the footer's Industry list, which opens this folder (/projects?industry=<id>)
  industry: string;
};

export type Project = {
  id: string;
  folder: ProjectFolderId;
  name: string;
  // industry and place, shown above the name
  kicker: string;
  text: string;
  href: string;
  screen: StaticImageData;
};

export const PROJECT_FOLDERS: ProjectFolder[] = [
  { id: "ecommerce", name: "E-commerce", line: "Online stores for coffee brands", industry: "E-commerce" },
  { id: "professional", name: "Professional Services", line: "Accounting and advisory firms", industry: "Accounting & Advisory" },
  { id: "staffing", name: "Staffing", line: "Recruiting and staffing agencies", industry: "Staffing & Recruiting" },
  { id: "healthcare", name: "Healthcare", line: "Dental practices", industry: "Healthcare & Dental" },
  { id: "travel", name: "Travel", line: "Tours and excursions", industry: "Travel & Tours" },
  { id: "pet", name: "Pet Care", line: "Mobile grooming and pet care", industry: "Pet Care & Grooming" },
  // concept designs for fictional brands, from the client's design canvases (asked by the client, 15 Dec)
  { id: "pools", name: "Pool Builders", line: "Concept sites for pool builders", industry: "Pool Builders" },
  { id: "wellness", name: "Wellness", line: "Concept sites for clinics and studios", industry: "Wellness & Therapy" },
];

export const PROJECTS: Project[] = [
  {
    id: "morrow",
    folder: "ecommerce",
    name: "Morrow Coffee Roasters",
    kicker: "Coffee Store Concept · Portland, Oregon",
    text: "Freshness is the reason to buy. The roast date leads the story, and the house blend is on sale before the first scroll.",
    href: `${ROUTES.projects}/morrow-coffee-roasters`,
    screen: projectMorrow,
  },
  {
    id: "alto",
    folder: "ecommerce",
    name: "Alto Coffee",
    kicker: "Coffee Store Concept · Denver, Colorado",
    text: "The altitude is the story. Every bag names its farm and height, and the hero puts the rarest lot right beside the headline.",
    href: `${ROUTES.projects}/alto-coffee`,
    screen: projectAlto,
  },
  {
    id: "tempo",
    folder: "ecommerce",
    name: "Tempo Cold Brew",
    kicker: "Cold Brew E-commerce · Austin, Texas",
    text: "A bold, can-first store where every flavour carries a tempo for its caffeine, and the bestseller box adds in one tap.",
    href: `${ROUTES.projects}/tempo-cold-brew`,
    screen: projectTempo,
  },
  {
    id: "gpa",
    folder: "professional",
    name: "GPA LLP",
    kicker: "Accounting · Edmonton, Canada",
    text: 'Serif italics soften a numbers business, and a real client review sits right beside "Book a consultation", where doubt shows up.',
    href: ROUTES.caseStudy.gpa,
    screen: projectGpa,
  },
  {
    id: "agg",
    folder: "staffing",
    name: "AGG Legal Staffing",
    kicker: "Legal Staffing · California And Nevada",
    text: "Two audiences, two doors. Hiring firms and legal professionals each get their own path from the very first screen.",
    href: `${ROUTES.projects}/agg-legal-staffing`,
    screen: projectAgg,
  },
  {
    id: "culturefit",
    folder: "staffing",
    name: "CultureFit Talent Partners",
    kicker: "Recruiting · Chicago, Nationwide",
    text: "One hand-circled word carries the promise, and two buttons split employers from candidates on the first screen.",
    href: `${ROUTES.projects}/culturefit-talent-partners`,
    screen: projectCulturefit,
  },
  {
    id: "cayman",
    folder: "travel",
    name: "Cayman Exquisite Excursions",
    kicker: "Tours And Travel · Grand Cayman, Cayman Islands",
    text: "Booking starts in the hero. Excursion, date, length and guests sit above the fold, with the refund promise right under the button.",
    href: `${ROUTES.projects}/cayman-exquisite-excursions`,
    screen: projectCayman,
  },
  {
    id: "grace",
    folder: "healthcare",
    name: "Grace Dental",
    kicker: "Dental Practice · Framingham, Massachusetts",
    text: "A two-part headline sets the promise, while the award, phone number and review score all sit inside the first screen.",
    href: `${ROUTES.projects}/grace-dental`,
    screen: projectGrace,
  },
  {
    id: "zeifmans",
    folder: "professional",
    name: "Zeifmans",
    kicker: "Accounting · Toronto, Canada",
    text: "A green accent carries the promise, and the firm’s awards and client count sit in a strip right under the hero.",
    href: `${ROUTES.projects}/zeifmans`,
    screen: projectZeifmans,
  },
  {
    id: "fluffy",
    folder: "pet",
    name: "Fluffy Puppy Mobile Salon",
    kicker: "Mobile Pet Grooming · Long Island, New York",
    text: "The van is the hero because the van is the service. Booking and the rating sit under one short promise.",
    href: `${ROUTES.projects}/fluffy-puppy-mobile-salon`,
    screen: projectFluffy,
  },
  {
    id: "empowered",
    folder: "staffing",
    name: "Empowered Staffing",
    kicker: "Staffing · United States",
    text: "A hiring or job-seeking switch sits above the headline, and a named client quote sits beside the photo.",
    href: `${ROUTES.projects}/empowered-staffing`,
    screen: projectEmpowered,
  },
  {
    id: "noble",
    folder: "healthcare",
    name: "Noble Smile",
    kicker: "Dental Practice · Katy, Texas",
    text: "The founding dentist is the hero image, with booking, a call button and the review score in one line under the headline.",
    href: `${ROUTES.projects}/noble-smile`,
    screen: projectNoble,
  },
  {
    id: "prestige",
    folder: "staffing",
    name: "Prestige Staffing",
    kicker: "National Staffing · United States",
    text: "Job seekers and employers split at the search bar, so neither has to scroll through content meant for the other.",
    href: `${ROUTES.projects}/prestige-staffing`,
    screen: projectPrestige,
  },
  {
    id: "warren",
    folder: "professional",
    name: "Warren Averett",
    kicker: "Accounting And Advisory",
    text: "Industries and services are split in the navigation, so every type of client finds their own way in.",
    href: `${ROUTES.projects}/warren-averett`,
    screen: projectWarren,
  },
  {
    id: "arpin",
    folder: "healthcare",
    name: "Dr. Arpin Khostegyan DDS",
    kicker: "Dental Practice",
    text: "The doctor leads the page, with booking and insurance answers placed before the treatments.",
    href: `${ROUTES.projects}/dr-arpin-khostegyan-dds`,
    screen: projectArpin,
  },
  {
    id: "ssusa",
    folder: "staffing",
    name: "Staffing Service USA",
    kicker: "Staffing · Central Pennsylvania",
    text: "Employers and job seekers each get their own button, with the history and review score in a strip below.",
    href: `${ROUTES.projects}/staffing-service-usa`,
    screen: projectSsusa,
  },
  {
    id: "petslounge",
    folder: "pet",
    name: "Pets Lounge",
    kicker: "Pet Grooming",
    text: "Services, prices and booking sit in one clear path for busy pet owners.",
    href: `${ROUTES.projects}/pets-lounge`,
    screen: projectPetslounge,
  },
  {
    id: "cohen",
    folder: "professional",
    name: "Cohen & Co",
    kicker: "Accounting",
    text: "A calm editorial layout gives a large firm the feel of a trusted advisor.",
    href: `${ROUTES.projects}/cohen-and-co`,
    screen: projectCohen,
  },
  {
    id: "scrubby",
    folder: "pet",
    name: "Scrubby Dubby Doo",
    kicker: "Mobile Pet Grooming",
    text: "A playful voice and bright photography, with the booking button never out of reach.",
    href: `${ROUTES.projects}/scrubby-dubby-doo`,
    screen: projectScrubby,
  },
  {
    id: "canines",
    folder: "pet",
    name: "Cleaning Canines",
    kicker: "Mobile Pet Grooming",
    text: "Service areas and booking are answered on the first screen, where mobile groomers lose most visitors.",
    href: `${ROUTES.projects}/cleaning-canines`,
    screen: projectCanines,
  },
  {
    id: "petbeauty",
    folder: "pet",
    name: "Pet Beauty Mobile",
    kicker: "Mobile Pet Grooming",
    text: "Before and after photos do the selling, with one booking action repeated down the page.",
    href: `${ROUTES.projects}/pet-beauty-mobile`,
    screen: projectPetbeauty,
  },
  {
    id: "calder",
    folder: "pools",
    name: "Calder Pools",
    kicker: "Pool Builder Concept · Hills District, Sydney",
    text: "A fixed-price quote form is the hero, with the owner’s face on it and a reply promised within one business day.",
    href: `${ROUTES.projects}/calder-pools`,
    screen: projectCalder,
  },
  {
    id: "ellery",
    folder: "pools",
    name: "Ellery Pools",
    kicker: "Pool Builder Concept · United States",
    text: "One address field starts a free 3D pool design, with 3,010 reviews sitting right under the button.",
    href: `${ROUTES.projects}/ellery-pools`,
    screen: projectEllery,
  },
  {
    id: "whitcomb",
    folder: "pools",
    name: "Whitcomb Pools & Spas",
    kicker: "Pool Builder Concept · Andover, Massachusetts",
    text: "A classic serif headline and a strip of crews, memberships and family history make a New England builder feel built to last.",
    href: `${ROUTES.projects}/whitcomb-pools-and-spas`,
    screen: projectWhitcomb,
  },
  {
    id: "langford",
    folder: "pools",
    name: "Langford Pools",
    kicker: "Pool Builder Concept · Dallas–Fort Worth, Texas",
    text: "The name fills the top of the photo like a magazine cover, and a featured project card shows the work before the scroll.",
    href: `${ROUTES.projects}/langford-pools`,
    screen: projectLangford,
  },
  {
    id: "ashcroft",
    folder: "pools",
    name: "Ashcroft Pools",
    kicker: "Pool Builder Concept · Sun Belt, United States",
    text: "A huge “Since 1954” headline and a written fixed-price promise answer the two worries every pool buyer has.",
    href: `${ROUTES.projects}/ashcroft-pools`,
    screen: projectAshcroft,
  },
  {
    id: "thayer",
    folder: "pools",
    name: "Thayer Gunite Pools",
    kicker: "Pool Builder Concept · Massachusetts",
    text: "A headline about New England winters and a live count of spring dig slots make waiting feel risky.",
    href: `${ROUTES.projects}/thayer-gunite-pools`,
    screen: projectThayer,
  },
  {
    id: "tolliver",
    folder: "pools",
    name: "Tolliver Pools",
    kicker: "Pool Builder Concept · Plano, Texas",
    text: "The rating leads the hero, the headline names Texas summers and a showroom card invites buyers to touch real tile.",
    href: `${ROUTES.projects}/tolliver-pools`,
    screen: projectTolliver,
  },
  {
    id: "hartwell",
    folder: "wellness",
    name: "Hartwell Counseling Group",
    kicker: "Counseling Concept · Fayetteville, North Carolina",
    text: "A calm headline about one honest talk, a free call and a list of who they help, right on the first screen.",
    href: `${ROUTES.projects}/hartwell-counseling-group`,
    screen: projectHartwell,
  },
  {
    id: "bayline",
    folder: "wellness",
    name: "Bayline Massage & Bodywork",
    kicker: "Massage Concept · Kent Island, Maryland",
    text: "A booking bar sits right on the hero photo: pick the treatment and length, see the price and the first opening.",
    href: `${ROUTES.projects}/bayline-massage-and-bodywork`,
    screen: projectBayline,
  },
  {
    id: "marlow",
    folder: "wellness",
    name: "Marlow Family Counseling",
    kicker: "Counseling Concept · Allen, Texas",
    text: "One question, “Who are you here for?”, splits kids, teens, couples and families on the first screen.",
    href: `${ROUTES.projects}/marlow-family-counseling`,
    screen: projectMarlow,
  },
  {
    id: "whitcombe",
    folder: "wellness",
    name: "Whitcombe Massage Clinic",
    kicker: "Massage Therapy Concept · Niagara Falls, Ontario",
    text: "The headline promises direct billing, a card shows today’s next opening and the insurers sit in a row below.",
    href: `${ROUTES.projects}/whitcombe-massage-clinic`,
    screen: projectWhitcombe,
  },
  {
    id: "ashford",
    folder: "wellness",
    name: "Ashford Whole Life Clinic",
    kicker: "Acupuncture Concept · Kirkland, Washington",
    text: "A quiet, monochrome page with one warm photo, two plain promises and the name set huge at the bottom.",
    href: `${ROUTES.projects}/ashford-whole-life-clinic`,
    screen: projectAshford,
  },
  {
    id: "linden",
    folder: "wellness",
    name: "Linden Yoga Studio",
    kicker: "Yoga Studio Concept · Cleveland Heights, Ohio",
    text: "A beginners series leads the hero, and a row of class types lets newcomers find their level in one glance.",
    href: `${ROUTES.projects}/linden-yoga-studio`,
    screen: projectLinden,
  },
  {
    id: "hollis",
    folder: "wellness",
    name: "Hollis House Wellness",
    kicker: "Wellness Spa Concept · Guilford, Connecticut",
    text: "An elegant serif headline and a booking bar on the photo make a historic spa easy to book.",
    href: `${ROUTES.projects}/hollis-house-wellness`,
    screen: projectHollis,
  },
  {
    id: "delmar",
    folder: "wellness",
    name: "Delmar Nutrition Co.",
    kicker: "Nutrition Concept · Carlsbad, California",
    text: "Two result cards float on the photo and a free 20-minute call sits under the headline with the ratings.",
    href: `${ROUTES.projects}/delmar-nutrition-co`,
    screen: projectDelmar,
  },
  {
    id: "brennan",
    folder: "wellness",
    name: "Brennan Physical Therapy",
    kicker: "Physical Therapy Concept · Jacksonville, Florida",
    text: "A bold “Back To Sport” headline, a strength chart beside the photo and one Doctor of PT from first visit to cleared.",
    href: `${ROUTES.projects}/brennan-physical-therapy`,
    screen: projectBrennan,
  },
];
