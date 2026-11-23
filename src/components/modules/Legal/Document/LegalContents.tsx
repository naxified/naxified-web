import Link from "next/link";
import type { LegalDocument } from "@/content/legal/types";
import { sectionNumber } from "@/lib/legal";

// The contents beside the document: every section, numbered as in the text, and the other legal page.
export function LegalContents({ doc }: { doc: LegalDocument }) {
  return (
    <nav className="lg-toc" aria-label="On this page">
      <div className="hd">
        <span className="lb">On This Page</span>
        <span className="ct">{doc.sections.length} Sections</span>
      </div>
      <div className="ls">
        <ol>
          {doc.sections.map((section, i) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                <span className="n">{sectionNumber(i)}</span>
                <span className="t">{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <Link className="rel" href={doc.related.href}>
        Also Read: {doc.related.name}
        <svg className="ico" aria-hidden="true">
          <use href="#i-arrow-right" />
        </svg>
      </Link>
    </nav>
  );
}
