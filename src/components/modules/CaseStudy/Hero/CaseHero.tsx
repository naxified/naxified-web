import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import type { CaseStudy } from "@/content/projects/caseStudies";
import { ROUTES } from "@/lib/routes";

// 1 Hero: breadcrumb, the promise beside the summary, the project facts and the site on a framed screen. The
// fluted ground answers the pointer, like the other inner pages.
export function CaseHero({ study }: { study: CaseStudy }) {
  return (
    <section className="p-hero" style={{ paddingBottom: 0, background: "#fff" }}>
      <div className="p-dawn" aria-hidden="true" />
      <HeroLight />
      <div className="zwrap">
        <nav className="p-crumb" aria-label="Breadcrumb">
          <Link href={ROUTES.home}>Home</Link>
          <i aria-hidden="true" />
          <Link href={ROUTES.projects}>Projects</Link>
          <i aria-hidden="true" />
          <b aria-current="page">{study.name}</b>
        </nav>
        <div className="p-split" style={{ alignItems: "end", gridTemplateColumns: "minmax(0,1fr) 420px" }}>
          <h1 className="p-h1">
            {study.title}
            <span className="it">{study.accent}</span>
          </h1>
          <p className="s-lead" style={{ margin: "0 0 8px" }}>
            {study.lead}
          </p>
        </div>
        <dl className="p-facts" style={{ "--n": study.facts.length } as CSSProperties}>
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="p-wide">
          <Image src={study.scene} alt={study.sceneAlt} sizes="(max-width: 1360px) calc(100vw - 48px), 1280px" priority />
        </div>
      </div>
    </section>
  );
}
