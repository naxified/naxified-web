import type { CSSProperties } from "react";
import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero/PageHero";
import type { CaseStudy } from "@/content/projects/caseStudies";
import { ROUTES } from "@/lib/routes";
import { ShowcaseGrow } from "./ShowcaseGrow";

// 1 Hero: the Projects page's banner (asked by the client), with the case study's own heading and summary and
// the project facts under them; no buttons or review proof here (asked by the client).
export function CaseHero({ study }: { study: CaseStudy }) {
  return (
    <PageHero
      crumb={study.name}
      trail={[{ name: "Projects", href: ROUTES.projects }]}
      title={study.title}
      accent={study.accent}
      lead={study.lead}
      actions={false}
    >
      {/* its rule draws in and the facts rise on load (05-animation-pass.css), so the scroll reveal leaves it */}
      <dl className="p-facts" style={{ "--n": study.facts.length } as CSSProperties} data-no-reveal>
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}

// 1b The site on a framed screen, right under the banner, growing from small to the full column as the page
// scrolls (ShowcaseGrow).
export function CaseShowcase({ study }: { study: CaseStudy }) {
  return (
    <section className="zsec zpa cs-shot">
      <div className="zwrap">
        <ShowcaseGrow>
          <div className="p-wide">
            <Image src={study.scene} alt={study.sceneAlt} sizes="(max-width: 1360px) calc(100vw - 48px), 1280px" priority />
          </div>
        </ShowcaseGrow>
      </div>
    </section>
  );
}
