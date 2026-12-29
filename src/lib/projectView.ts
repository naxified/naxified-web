import { ROUTES } from "@/lib/routes";

// What the Projects page shows, as its address says it: which folder is open (null, the folders themselves) and which
// page of it. /projects?industry=pools&page=2 can be shared, and Back returns to it from a case study.
export type ProjectView = { open: string | null; page: number };

export const ALL_PROJECTS = "all";
export const FOLDERS_VIEW: ProjectView = { open: null, page: 1 };

export function readView(search: string, folders: readonly string[]): ProjectView {
  const params = new URLSearchParams(search);
  const open = params.get("industry")?.trim().toLowerCase() ?? "";
  if (!folders.includes(open)) return FOLDERS_VIEW;
  const page = Number(params.get("page"));
  return { open, page: Number.isInteger(page) && page > 1 ? page : 1 };
}

export function viewHref({ open, page }: ProjectView): string {
  if (!open) return ROUTES.projects;
  return `${ROUTES.projects}?industry=${open}${page > 1 ? `&page=${page}` : ""}`;
}

export function sameView(a: ProjectView, b: ProjectView): boolean {
  return a.open === b.open && a.page === b.page;
}
