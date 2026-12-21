import Image from "next/image";
import Link from "next/link";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import type { CaseStudy } from "@/content/projects/caseStudies";
import { ROUTES } from "@/lib/routes";

// 5 The result beside the pages laid out, then the band that leads on to the next project. The picture rises
// in and settles once in view, and the band brings the next project in (RevealOnView; the styles in
// 05-animation-pass.css and 06-anim2.css).
export function CaseResult({ study }: { study: CaseStudy }) {
  const { result, next } = study;
  return (
    <section className="zsec zpa cs-res">
      <div className="zwrap p-two">
        <div>
          <span className="s-tag">The Result</span>
          <h3>
            {result.title[0]}
            <br />
            {result.title[1]}
          </h3>
          <p>{result.text}</p>
        </div>
        <div className="p-wide" style={{ marginTop: 0 }} data-no-reveal>
          <Image src={result.scene} alt={result.sceneAlt} sizes="(max-width: 1180px) calc(100vw - 48px), 608px" />
        </div>
      </div>
      <div className="zwrap">
        <div className="p-band dkx hz" style={{ marginTop: 96 }} data-no-reveal>
          <span className="hz-fx" aria-hidden="true">
            <span className="gr" />
          </span>
          <div>
            <span className="s-tag dk">Next Project</span>
            <h3>
              {next.name}
              <span className="it"> · {next.line}</span>
            </h3>
            <p>{next.text}</p>
          </div>
          <div className="qacts">
            <Link prefetch={false} className="btn btn-glow" href={`${ROUTES.projects}/${next.slug}`}>
              View Case Study
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
            <Link prefetch={false} className="btn btn-white" href={ROUTES.projects}>
              See All Projects
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <RevealOnView items=".p-wide, .p-band" />
    </section>
  );
}
