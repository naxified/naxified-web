import type { StaticImageData } from "next/image";
import workAggM from "@/assets/home/work/agg-m.webp";
import workAggT from "@/assets/home/work/agg-t.webp";
import workAltoM from "@/assets/home/work/alto-m.webp";
import workAltoT from "@/assets/home/work/alto-t.webp";
import workCaninesM from "@/assets/home/work/canines-m.webp";
import workCaninesT from "@/assets/home/work/canines-t.webp";
import workEmpoweredM from "@/assets/home/work/empowered-m.webp";
import workEmpoweredT from "@/assets/home/work/empowered-t.webp";
import workHartwellM from "@/assets/home/work/hartwell-m.webp";
import workHartwellT from "@/assets/home/work/hartwell-t.webp";
import workMarlowM from "@/assets/home/work/marlow-m.webp";
import workMarlowT from "@/assets/home/work/marlow-t.webp";
import workMorrowM from "@/assets/home/work/morrow-m.webp";
import workMorrowT from "@/assets/home/work/morrow-t.webp";
import workPetbeautyM from "@/assets/home/work/petbeauty-m.webp";
import workPetbeautyT from "@/assets/home/work/petbeauty-t.webp";
import workZeifmansM from "@/assets/home/work/zeifmans-m.webp";
import workZeifmansT from "@/assets/home/work/zeifmans-t.webp";

// The Home "Recent Work" device row, in its order. Each project shows as a pair, its site on an iPad and then the
// same site on an iPhone (client, 15 Dec). No project here is shown in another project showcase on the site
// (Selected Work, the About reel, the service pages' project cards), also asked by the client. Hartwell and Marlow
// are concept designs for made-up brands, so their labels say so.
// tone: the status bar's text colour over the screen's top ("lt" light, "dk" dark); a tablet's bar sits on bar,
// the colour of the site's top edge; a phone's home indicator takes home over the screen's bottom.
export type RecentDevice =
  | { kind: "tab"; label: string; screen: StaticImageData; tone: "lt" | "dk"; bar: string }
  | { kind: "ph"; label: string; screen: StaticImageData; tone: "lt" | "dk"; home: "lt" | "dk" };

export const RECENT_DEVICES: RecentDevice[] = [
  { kind: "tab", label: "Hartwell Counseling Group concept website on an iPad", screen: workHartwellT, tone: "dk", bar: "rgb(244,239,141)" },
  { kind: "ph", label: "Hartwell Counseling Group concept website on an iPhone", screen: workHartwellM, tone: "dk", home: "lt" },
  { kind: "tab", label: "Alto Coffee concept online store on an iPad", screen: workAltoT, tone: "lt", bar: "rgb(36,19,11)" },
  { kind: "ph", label: "Alto Coffee concept online store on an iPhone", screen: workAltoM, tone: "lt", home: "dk" },
  { kind: "tab", label: "AGG Legal Staffing website on an iPad", screen: workAggT, tone: "lt", bar: "rgb(90,79,103)" },
  { kind: "ph", label: "AGG Legal Staffing website on an iPhone", screen: workAggM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Marlow Family Counseling concept website on an iPad", screen: workMarlowT, tone: "lt", bar: "rgb(48,31,41)" },
  { kind: "ph", label: "Marlow Family Counseling concept website on an iPhone", screen: workMarlowM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Morrow Coffee Roasters concept online store on an iPad", screen: workMorrowT, tone: "dk", bar: "rgb(255,255,255)" },
  { kind: "ph", label: "Morrow Coffee Roasters concept online store on an iPhone", screen: workMorrowM, tone: "dk", home: "dk" },
  { kind: "tab", label: "Cleaning Canines website on an iPad", screen: workCaninesT, tone: "lt", bar: "rgb(29,24,26)" },
  { kind: "ph", label: "Cleaning Canines website on an iPhone", screen: workCaninesM, tone: "dk", home: "lt" },
  { kind: "tab", label: "Empowered Staffing website on an iPad", screen: workEmpoweredT, tone: "lt", bar: "rgb(8,33,34)" },
  { kind: "ph", label: "Empowered Staffing website on an iPhone", screen: workEmpoweredM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Pet Beauty Mobile website on an iPad", screen: workPetbeautyT, tone: "lt", bar: "rgb(79,89,35)" },
  { kind: "ph", label: "Pet Beauty Mobile website on an iPhone", screen: workPetbeautyM, tone: "lt", home: "dk" },
  { kind: "tab", label: "Zeifmans website on an iPad", screen: workZeifmansT, tone: "dk", bar: "rgb(247,248,243)" },
  { kind: "ph", label: "Zeifmans website on an iPhone", screen: workZeifmansM, tone: "dk", home: "dk" },
];
