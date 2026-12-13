import { PageHero } from "@/components/shared/PageHero/PageHero";

// 1 Hero, the same banner as the services page (asked by the client), with the artboard's copy.
export function ProjectsHero() {
  return (
    <PageHero
      crumb="Projects"
      title="Websites That Make Businesses"
      accent="Look Established."
      lead="Designed and built for online stores, accounting firms, recruiters, dentists, travel and pet care brands, so first-time visitors see a business they can trust. Hover any project to scroll its full homepage."
    />
  );
}
