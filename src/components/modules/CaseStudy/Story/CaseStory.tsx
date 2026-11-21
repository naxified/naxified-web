import type { CaseStudy } from "@/content/projects/caseStudies";

// 2 The brief and the approach, side by side.
export function CaseStory({ study }: { study: CaseStudy }) {
  return (
    <section className="zsec zpa">
      <div className="zwrap p-two" data-reveal-stagger>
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
      </div>
    </section>
  );
}
