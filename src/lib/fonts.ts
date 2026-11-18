import { Instrument_Sans } from "next/font/google";

// The one typeface on the site. Self-hosted by next/font at build time: no request to Google
// from the visitor's browser, and the fallback is size-adjusted so text does not jump on load.
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-sans",
});
