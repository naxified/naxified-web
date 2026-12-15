import type { Metadata } from "next";
import { ProjectsHero } from "@/components/modules/Projects/Hero/ProjectsHero";
import { ProjectLibrary } from "@/components/modules/Projects/Library/ProjectLibrary";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { getEnv } from "@/env";
import { PROJECTS } from "@/content/projects/projects";
import { breadcrumbJsonLd, graph, itemListJsonLd } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/projects/index.css";

const description =
  "Website design portfolio: sites Naxified designed and built for accounting firms, recruiters, dentists, coffee, travel and pet care brands, filed by industry.";

export const metadata: Metadata = pageMetadata({ title: "Website Design Portfolio & Case Studies", description, path: ROUTES.projects });

// Projects, from the "Projects · Filterable Portfolio" artboard on the design canvas: the services banner
// (asked by the client), then the portfolio as folders, six projects to a page.
export default function ProjectsPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site pj-site" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Projects", path: ROUTES.projects },
          ]),
          itemListJsonLd(
            "Naxified Projects",
            PROJECTS.map((project) => ({
              type: "CreativeWork",
              name: `${project.name} Website`,
              description: project.text,
              // only the case studies are pages on this site
              ...(project.href.startsWith("/") && { url: `${origin}${project.href}` }),
            })),
          ),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <ProjectsHero />
        <ProjectLibrary />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
