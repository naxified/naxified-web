import { PROJECTS, type Project } from "@/content/projects/projects";

// The projects the About page's reel shows, in its order: one of each kind of business we build for.
const REEL_IDS = ["gpa", "agg", "cayman", "grace", "zeifmans", "fluffy", "noble", "prestige"];

export const REEL_PROJECTS: Project[] = REEL_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter((project): project is Project =>
  Boolean(project),
);
