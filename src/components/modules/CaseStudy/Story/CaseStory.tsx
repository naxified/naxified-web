import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import type { CaseStudy } from "@/content/projects/caseStudies";

// 2 The brief and the approach, side by side. Once seen, the brief is written in and a light carries it across to
// the approach, which is written in after it (RevealOnView; the styles in 06-anim2.css), so the site-wide reveal
// leaves it.
export function CaseStory({ study }: { study: CaseStudy }) {
  return (
    <section className="zsec zpa cs-story">
      <div className="zwrap p-two" data-no-reveal>
        {[
          { tag: "The Brief", ...study.brief },
          { tag: "Our Approach", ...study.approach },
        ].map((part) => (
          <div key={part.tag}>
            <span className="s-tag">{part.tag}</span>
            <h3>
              {part.title[0]}
              <br />
              {part.title[1]}
            </h3>
            <p>{part.text}</p>
          </div>
        ))}
        <span className="cs-beam" aria-hidden="true" />
      </div>
      <RevealOnView items=".p-two > div" />
    </section>
  );
}
