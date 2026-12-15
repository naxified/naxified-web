import type { StaticImageData } from "next/image";
import workAggM from "@/assets/home/work/agg-m.webp";
import workAltoM from "@/assets/home/work/alto-m.webp";
import workBaylineT from "@/assets/home/work/bayline-t.webp";
import workCaninesM from "@/assets/home/work/canines-m.webp";
import workEmpoweredM from "@/assets/home/work/empowered-m.webp";
import workGraceT from "@/assets/home/work/grace-t.webp";
import workHartwellT from "@/assets/home/work/hartwell-t.webp";
import workLindenT from "@/assets/home/work/linden-t.webp";
import workMarlowT from "@/assets/home/work/marlow-t.webp";
import workPetbeautyM from "@/assets/home/work/petbeauty-m.webp";
import workTempoM from "@/assets/home/work/tempo-m.webp";
import workWarrenT from "@/assets/home/work/warren-t.webp";
import workWhitcombeT from "@/assets/home/work/whitcombe-t.webp";
import workZeifmansM from "@/assets/home/work/zeifmans-m.webp";

// The Home "Recent Work" device row, in its order: an iPad, then an iPhone, and so on. No project here is shown
// in another project showcase on the site (Selected Work, the About reel, the service pages' project cards),
// asked by the client on 15 Dec. The wellness sites are concept designs for made-up brands, so their labels say so.
// tone: the status bar's text colour over the screen's top ("lt" light, "dk" dark); a tablet's bar sits on bar,
// the colour of the site's top edge; a phone's home indicator takes home over the screen's bottom.
export type RecentDevice =
  | { kind: "tab"; label: string; screen: StaticImageData; tone: "lt" | "dk"; bar: string }
  | { kind: "ph"; label: string; screen: StaticImageData; tone: "lt" | "dk"; home: "lt" | "dk" };

export const RECENT_DEVICES: RecentDevice[] = [
  { kind: "tab", label: "Hartwell Counseling Group concept website on an iPad", screen: workHartwellT, tone: "dk", bar: "rgb(244,239,141)" },
  { kind: "ph", label: "Alto Coffee online store on an iPhone", screen: workAltoM, tone: "lt", home: "dk" },
  { kind: "tab", label: "Grace Dental website on an iPad", screen: workGraceT, tone: "lt", bar: "rgb(36,55,56)" },
  { kind: "ph", label: "Tempo Cold Brew online store on an iPhone", screen: workTempoM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Marlow Family Counseling concept website on an iPad", screen: workMarlowT, tone: "lt", bar: "rgb(48,31,41)" },
  { kind: "ph", label: "AGG Legal Staffing website on an iPhone", screen: workAggM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Warren Averett website on an iPad", screen: workWarrenT, tone: "dk", bar: "rgb(233,241,244)" },
  { kind: "ph", label: "Cleaning Canines website on an iPhone", screen: workCaninesM, tone: "dk", home: "lt" },
  { kind: "tab", label: "Linden Yoga Studio concept website on an iPad", screen: workLindenT, tone: "lt", bar: "rgb(55,42,37)" },
  { kind: "ph", label: "Empowered Staffing website on an iPhone", screen: workEmpoweredM, tone: "lt", home: "lt" },
  { kind: "tab", label: "Whitcombe Massage Clinic concept website on an iPad", screen: workWhitcombeT, tone: "dk", bar: "rgb(255,255,255)" },
  { kind: "ph", label: "Pet Beauty Mobile website on an iPhone", screen: workPetbeautyM, tone: "lt", home: "dk" },
  { kind: "tab", label: "Bayline Massage & Bodywork concept website on an iPad", screen: workBaylineT, tone: "dk", bar: "rgb(215,236,233)" },
  { kind: "ph", label: "Zeifmans website on an iPhone", screen: workZeifmansM, tone: "dk", home: "dk" },
];
