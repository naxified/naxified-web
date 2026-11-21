import type { StaticImageData } from "next/image";
import flagsAe from "@/assets/flags/ae.svg";
import flagsAu from "@/assets/flags/au.svg";
import flagsCa from "@/assets/flags/ca.svg";
import flagsGb from "@/assets/flags/gb.svg";
import flagsIe from "@/assets/flags/ie.svg";
import flagsUs from "@/assets/flags/us.svg";

// The countries the About page's globe marks, with the point its pin sits on (degrees), and the studio the
// lines fly from.
// `side` stands the label beside its point instead of above it, where two neighbours would overlap.
export type ClientCountry = { code: string; name: string; region: string; flag: StaticImageData; lat: number; lon: number; side?: "left" | "right" };

export const CLIENT_COUNTRIES: ClientCountry[] = [
  { code: "us", name: "United States", region: "North America", flag: flagsUs, lat: 39, lon: -98 },
  { code: "ca", name: "Canada", region: "North America", flag: flagsCa, lat: 56, lon: -106 },
  { code: "uk", name: "United Kingdom", region: "Europe", flag: flagsGb, lat: 53.5, lon: -1.5, side: "right" },
  { code: "ie", name: "Ireland", region: "Europe", flag: flagsIe, lat: 53.2, lon: -8, side: "left" },
  { code: "ae", name: "United Arab Emirates", region: "Middle East", flag: flagsAe, lat: 24, lon: 54, side: "left" },
  { code: "au", name: "Australia", region: "Oceania", flag: flagsAu, lat: -25, lon: 134 },
];

// Dhaka, Bangladesh
export const STUDIO = { name: "Naxified Studio", lat: 23.8, lon: 90.4 };
