import type { StaticImageData } from "next/image";
import flagsAe from "@/assets/flags/ae.svg";
import flagsAu from "@/assets/flags/au.svg";
import flagsCa from "@/assets/flags/ca.svg";
import flagsGb from "@/assets/flags/gb.svg";
import flagsIe from "@/assets/flags/ie.svg";
import flagsUs from "@/assets/flags/us.svg";

// The countries with Naxified clients, shown on the About page, with the point their pin sits on (degrees) and
// the clock their local time is read from. A country that spans several time zones is read in the one most of
// its people live in, named by its best-known city (`city`); that is a time zone, not where a client is.
// `side` stands the label beside its point instead of above it, where two neighbours would overlap.
export type ClientCountry = {
  code: string;
  name: string;
  region: string;
  flag: StaticImageData;
  lat: number;
  lon: number;
  zone: string;
  city: string;
  side?: "left" | "right";
};

export const CLIENT_COUNTRIES: ClientCountry[] = [
  { code: "us", name: "United States", region: "North America", flag: flagsUs, lat: 39, lon: -98, zone: "America/New_York", city: "New York" },
  { code: "ca", name: "Canada", region: "North America", flag: flagsCa, lat: 56, lon: -106, zone: "America/Toronto", city: "Toronto" },
  { code: "uk", name: "United Kingdom", region: "Europe", flag: flagsGb, lat: 53.5, lon: -1.5, zone: "Europe/London", city: "London", side: "right" },
  { code: "ie", name: "Ireland", region: "Europe", flag: flagsIe, lat: 53.2, lon: -8, zone: "Europe/Dublin", city: "Dublin", side: "left" },
  { code: "ae", name: "United Arab Emirates", region: "Middle East", flag: flagsAe, lat: 24, lon: 54, zone: "Asia/Dubai", city: "Dubai", side: "left" },
  { code: "au", name: "Australia", region: "Oceania", flag: flagsAu, lat: -25, lon: 134, zone: "Australia/Sydney", city: "Sydney" },
];

// The studio in Noakhali, Bangladesh (client, 29 Dec: not Dhaka; only the time zone's name says so), where the lines fly
// from, and the office in Decatur, Georgia (USA).
export const STUDIO = { name: "Naxified Studio", place: "Noakhali, Bangladesh", lat: 22.9, lon: 91.1, zone: "Asia/Dhaka", city: "Noakhali" };
export const OFFICE = { name: "Naxified Office", place: "Decatur, Georgia", lat: 33.8, lon: -84.3, zone: "America/New_York", city: "Decatur" };

// Business hours, in each country's own time: when calls are booked.
export const BUSINESS_HOURS = { open: 9, close: 17 };
