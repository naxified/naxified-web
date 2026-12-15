import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseHero, CaseShowcase } from "@/components/modules/CaseStudy/Hero/CaseHero";
import { CaseResult } from "@/components/modules/CaseStudy/Result/CaseResult";
import { CaseStory } from "@/components/modules/CaseStudy/Story/CaseStory";
import { DesignDecisions } from "@/components/modules/CaseStudy/Decisions/DesignDecisions";
import { FullPage } from "@/components/modules/CaseStudy/FullPage/FullPage";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { CASE_STUDIES, getCaseStudy } from "@/content/projects/caseStudies";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, caseStudyJsonLd, graph } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/case-study/index.css";

// Only the case studies that exist; any other /projects/<slug> is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({ title: `${study.name} Website Case Study`, description: study.description, path: `${ROUTES.projects}/${study.slug}` });
}

// A case study, from the "Case Study · GPA LLP" artboard on the design canvas, section by section.
export default async function CaseStudyPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site cs" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Projects", path: ROUTES.projects },
            { name: study.name, path: `${ROUTES.projects}/${study.slug}` },
          ]),
          caseStudyJsonLd(origin, {
            name: study.name,
            description: study.description,
            path: `${ROUTES.projects}/${study.slug}`,
            image: study.scene.src,
            industry: study.facts.find((fact) => fact.label === "Industry")?.value ?? "",
            location: study.facts.find((fact) => fact.label === "Location")?.value ?? "",
          }),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <CaseHero study={study} />
        <CaseShowcase study={study} />
        <CaseStory study={study} />
        <DesignDecisions study={study} />
        <FullPage study={study} />
        <CaseResult study={study} />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
