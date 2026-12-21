import Link from "next/link";
import type { LegalBlock, LegalDocument } from "@/content/legal/types";
import { sectionNumber } from "@/lib/legal";
import { RichText } from "./RichText";

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "p") {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="lg-ul">
        {block.items.map((item, i) => (
          <li key={i}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="lg-cards">
      {block.items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>
            <RichText text={item.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

// The document itself: the points worth knowing first, then every numbered section, each opening with its
// "In plain English" summary where it has one, and a pointer to the other legal page at the end.
export function LegalArticle({ doc }: { doc: LegalDocument }) {
  return (
    <article className="lg-art">
      {doc.highlights && (
        <ul className="lg-glance" aria-label="At a glance">
          {doc.highlights.map((item) => (
            <li key={item.title}>
              <span className="bx" aria-hidden="true">
                <svg className="ico">
                  <use href={`#i-${item.icon}`} />
                </svg>
              </span>
              <b>{item.title}</b>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      )}
      {doc.sections.map((section, i) => (
        <section key={section.id} id={section.id} className="lg-sec" aria-labelledby={`${section.id}-h`}>
          <h2 id={`${section.id}-h`}>
            <span className="n" aria-hidden="true">
              {sectionNumber(i)}
            </span>
            <span className="t">{section.title}</span>
          </h2>
          {section.summary && (
            <div className="lg-sum" role="note">
              <span className="lb">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>
                In Plain English
              </span>
              <p>{section.summary}</p>
            </div>
          )}
          {section.body.map((block, j) => (
            <Block key={j} block={block} />
          ))}
        </section>
      ))}
      <Link prefetch={false} className="lg-next" href={doc.related.href}>
        <span className="tx">
          <small>Read Next</small>
          <b>{doc.related.name}</b>
          <span>{doc.related.text}</span>
        </span>
        <span className="go" aria-hidden="true">
          <svg className="ico">
            <use href="#i-arrow-right" />
          </svg>
        </span>
      </Link>
    </article>
  );
}
