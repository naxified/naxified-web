import type { StaticImageData } from "next/image";
import selectedWorkCayman from "@/assets/home/selected-work/cayman.webp";
import selectedWorkCulturefit from "@/assets/home/selected-work/culturefit.webp";
import selectedWorkFluffy from "@/assets/home/selected-work/fluffy.webp";
import selectedWorkGpa from "@/assets/home/selected-work/gpa.webp";
import selectedWorkMorrow from "@/assets/home/selected-work/morrow.webp";
import { ROUTES } from "@/lib/routes";

// The projects in the Home "Selected Work" stage, in scroll order. The screen is the site's first view. None of them
// is shown in another project showcase on the site (client, 15 Dec): Morrow took Grace Dental's place.
export type SelectedWork = {
  category: string;
  name: string;
  why: string;
  where: string;
  services: string;
  href: string;
  cta: string;
  screen: StaticImageData;
};

export const HOME_SELECTED_WORK: SelectedWork[] = [
  {
    category: "Accounting Firm",
    name: "GPA LLP",
    why: 'Serif italics soften a numbers business, and a real client review sits right beside "Book a consultation", where doubt shows up.',
    where: "Edmonton, Canada.",
    services: "Website design for desktop and mobile.",
    href: ROUTES.caseStudy.gpa,
    cta: "Read The Case Study",
    screen: selectedWorkGpa,
  },
  {
    category: "Mobile Pet Grooming",
    name: "Fluffy Puppy Mobile Salon",
    why: "The van is the hero because the van is the service. Booking and the rating sit under one short promise.",
    where: "Long Island, New York.",
    services: "Design and development for desktop and mobile.",
    href: ROUTES.projects,
    cta: "View The Project",
    screen: selectedWorkFluffy,
  },
  {
    category: "Tours And Travel",
    name: "Cayman Exquisite Excursions",
    why: "Booking starts in the hero. Excursion, date, length and guests sit above the fold, with the refund promise right under the button.",
    where: "Grand Cayman, Cayman Islands.",
    services: "Design and development for desktop and mobile.",
    href: ROUTES.projects,
    cta: "View The Project",
    screen: selectedWorkCayman,
  },
  {
    category: "Coffee Roaster",
    name: "Morrow Coffee Roasters",
    why: "Freshness is the reason to buy: the roast date leads the story, and the house blend is on sale before the first scroll.",
    where: "Portland, Oregon.",
    services: "E-commerce design and development for desktop and mobile.",
    href: `${ROUTES.projects}/morrow-coffee-roasters`,
    cta: "Read The Case Study",
    screen: selectedWorkMorrow,
  },
  {
    category: "Recruiting Agency",
    name: "CultureFit Talent Partners",
    why: "One hand-circled word carries the promise, and two buttons split employers from candidates on the first screen.",
    where: "Chicago, Nationwide.",
    services: "Website design for desktop and mobile.",
    href: ROUTES.projects,
    cta: "View The Project",
    screen: selectedWorkCulturefit,
  },
];
