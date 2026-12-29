import type { StaticImageData } from "next/image";
import peekAgg from "@/assets/projects/peeks/agg.webp";
import peekAlto from "@/assets/projects/peeks/alto.webp";
import peekArpin from "@/assets/projects/peeks/arpin.webp";
import peekBayline from "@/assets/projects/peeks/bayline.webp";
import peekCalder from "@/assets/projects/peeks/calder.webp";
import peekCayman from "@/assets/projects/peeks/cayman.webp";
import peekCulturefit from "@/assets/projects/peeks/culturefit.webp";
import peekEllery from "@/assets/projects/peeks/ellery.webp";
import peekEmpowered from "@/assets/projects/peeks/empowered.webp";
import peekFluffy from "@/assets/projects/peeks/fluffy.webp";
import peekGpa from "@/assets/projects/peeks/gpa.webp";
import peekGrace from "@/assets/projects/peeks/grace.webp";
import peekHartwell from "@/assets/projects/peeks/hartwell.webp";
import peekMarlow from "@/assets/projects/peeks/marlow.webp";
import peekMorrow from "@/assets/projects/peeks/morrow.webp";
import peekNoble from "@/assets/projects/peeks/noble.webp";
import peekPetslounge from "@/assets/projects/peeks/petslounge.webp";
import peekScrubby from "@/assets/projects/peeks/scrubby.webp";
import peekTempo from "@/assets/projects/peeks/tempo.webp";
import peekWarren from "@/assets/projects/peeks/warren.webp";
import peekWhitcomb from "@/assets/projects/peeks/whitcomb.webp";
import peekZeifmans from "@/assets/projects/peeks/zeifmans.webp";

// The pictures that peek out of the folders on /projects: the first screen of the first three projects of each folder,
// cut small by scripts/project-peeks.mjs. A project without one here shows its full screenshot instead, which looks the
// same but is far heavier.
export const PROJECT_PEEKS: Record<string, StaticImageData | undefined> = {
  morrow: peekMorrow,
  alto: peekAlto,
  tempo: peekTempo,
  gpa: peekGpa,
  zeifmans: peekZeifmans,
  warren: peekWarren,
  agg: peekAgg,
  culturefit: peekCulturefit,
  empowered: peekEmpowered,
  grace: peekGrace,
  noble: peekNoble,
  arpin: peekArpin,
  cayman: peekCayman,
  fluffy: peekFluffy,
  petslounge: peekPetslounge,
  scrubby: peekScrubby,
  calder: peekCalder,
  ellery: peekEllery,
  whitcomb: peekWhitcomb,
  hartwell: peekHartwell,
  bayline: peekBayline,
  marlow: peekMarlow,
};
