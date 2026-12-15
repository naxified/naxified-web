import { PROJECTS, type Project, type ProjectFolderId } from "@/content/projects/projects";

// The recent work the About page's reel shows, in its order: four projects, each a different kind of business
// (asked by the client), none of them shown in another project showcase on the site (client, 15 Dec). Calder and
// Hollis House are concept designs; their case studies say so.
const REEL_IDS = ["arpin", "petslounge", "calder", "hollis"];

export const REEL_PROJECTS: Project[] = REEL_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter((project): project is Project =>
  Boolean(project),
);

// The kind of business each folder holds, as the reel names it in large type beside the project in front.
export const REEL_CATEGORY: Record<ProjectFolderId, string> = {
  ecommerce: "E-commerce",
  professional: "Accounting",
  staffing: "Staffing",
  healthcare: "Dental",
  travel: "Travel",
  pet: "Pet Care",
  pools: "Pools",
  wellness: "Wellness",
};
