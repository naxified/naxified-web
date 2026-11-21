import type { StaticImageData } from "next/image";
import teamAfsar from "@/assets/about/team/afsar.webp";
import teamArif from "@/assets/about/team/arif.webp";
import teamHabib from "@/assets/about/team/habib.webp";
import teamKhaled from "@/assets/about/team/khaled.webp";
import teamRakib from "@/assets/about/team/rakib.webp";
import teamSaied from "@/assets/about/team/saied.webp";
import teamSharmin from "@/assets/about/team/sharmin.webp";
import teamTamim from "@/assets/about/team/tamim.webp";
import teamTazul from "@/assets/about/team/tazul.webp";

// The team on the About page, numbered in reading order (left column 01, 03, 05..., right column 02, 04...).
export type TeamMember = {
  name: string;
  role: string;
  // the longer title used in the photo's description, when it differs
  fullRole?: string;
  department: "Leadership" | "Development" | "Growth" | "Strategy" | "Design";
  photo: StaticImageData;
  // where the face sits in the portrait, when it is not near the top
  focus?: string;
};

export const TEAM: TeamMember[] = [
  { name: "Habibullah Mahmud", role: "Founder & CEO", department: "Leadership", photo: teamHabib },
  {
    name: "Arif Rahman",
    role: "Co-Founder, Full Stack Developer",
    fullRole: "Co-Founder, Full Stack Web & App Developer",
    department: "Development",
    photo: teamArif,
  },
  { name: "Saied Mahmood", role: "Organic Growth & Content Executive", department: "Growth", photo: teamSaied },
  { name: "Afsar Uddin", role: "Head of Business Analysis", department: "Strategy", photo: teamAfsar },
  { name: "Mohammad Tamim", role: "Website UI/UX Designer", department: "Design", photo: teamTamim },
  { name: "Mohammad Rakib", role: "Brand Identity Designer", department: "Design", photo: teamRakib },
  { name: "Khaled Mahmud", role: "Senior Web Developer", department: "Development", photo: teamKhaled },
  { name: "Tazul Islam", role: "Senior CMS Developer", department: "Development", photo: teamTazul },
  { name: "Sharmin Akter", role: "Organic Growth & SEO Expert", department: "Growth", photo: teamSharmin, focus: "50% 32%" },
];
