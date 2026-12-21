import type { StaticImageData } from "next/image";
import peekAgg from "@/assets/projects/peek/agg.webp";
import peekAlto from "@/assets/projects/peek/alto.webp";
import peekArpin from "@/assets/projects/peek/arpin.webp";
import peekBayline from "@/assets/projects/peek/bayline.webp";
import peekCalder from "@/assets/projects/peek/calder.webp";
import peekCayman from "@/assets/projects/peek/cayman.webp";
import peekCulturefit from "@/assets/projects/peek/culturefit.webp";
import peekEllery from "@/assets/projects/peek/ellery.webp";
import peekEmpowered from "@/assets/projects/peek/empowered.webp";
import peekFluffy from "@/assets/projects/peek/fluffy.webp";
import peekGpa from "@/assets/projects/peek/gpa.webp";
import peekGrace from "@/assets/projects/peek/grace.webp";
import peekHartwell from "@/assets/projects/peek/hartwell.webp";
import peekMarlow from "@/assets/projects/peek/marlow.webp";
import peekMorrow from "@/assets/projects/peek/morrow.webp";
import peekNoble from "@/assets/projects/peek/noble.webp";
import peekPetslounge from "@/assets/projects/peek/petslounge.webp";
import peekScrubby from "@/assets/projects/peek/scrubby.webp";
import peekTempo from "@/assets/projects/peek/tempo.webp";
import peekWarren from "@/assets/projects/peek/warren.webp";
import peekWhitcomb from "@/assets/projects/peek/whitcomb.webp";
import peekZeifmans from "@/assets/projects/peek/zeifmans.webp";

// The top of each project's homepage, 1200 x 1800, for the screens that peek out of the folders on /projects (speed
// audit, 21 Dec). A peek shows only the top of a screen (its box is about 1.2 times as tall as wide at every width),
// so sending the full-length screenshot (up to 1200 x 6400) cost a phone 4 MB for nothing. A project with no peek
// here falls back to its full screen. Add one when a project becomes one of the first three in a folder.
export const PEEKS: Readonly<Partial<Record<string, StaticImageData>>> = {
  agg: peekAgg,
  alto: peekAlto,
  arpin: peekArpin,
  bayline: peekBayline,
  calder: peekCalder,
  cayman: peekCayman,
  culturefit: peekCulturefit,
  ellery: peekEllery,
  empowered: peekEmpowered,
  fluffy: peekFluffy,
  gpa: peekGpa,
  grace: peekGrace,
  hartwell: peekHartwell,
  marlow: peekMarlow,
  morrow: peekMorrow,
  noble: peekNoble,
  petslounge: peekPetslounge,
  scrubby: peekScrubby,
  tempo: peekTempo,
  warren: peekWarren,
  whitcomb: peekWhitcomb,
  zeifmans: peekZeifmans,
};
