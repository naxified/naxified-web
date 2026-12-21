import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero/PageHero";
import type { LegalDocument } from "@/content/legal/types";
import { SITE } from "@/content/site";
import { readingMinutes } from "@/lib/legal";

// 1 Hero: the inner pages' banner without the buttons or the review proof (as on About), and the document's
// facts under the lead: when it last changed, how long it takes to read, who to ask and the other legal page.
export function LegalHero({ doc }: { doc: LegalDocument }) {
  const minutes = readingMinutes(doc);
  return (
    <PageHero crumb={doc.name} title={doc.title} accent={doc.accent} lead={doc.lead} actions={false}>
      <dl className="lg-meta">
        <div>
          <dt>Last Updated</dt>
          <dd>
            <time dateTime={doc.updated.iso}>{doc.updated.label}</time>
          </dd>
        </div>
        <div>
          <dt>Reading Time</dt>
          <dd>{minutes === 1 ? "1 minute" : `${minutes} minutes`}</dd>
        </div>
        <div>
          <dt>Questions</dt>
          <dd>
            <a href={SITE.links.email}>{SITE.email}</a>
          </dd>
        </div>
        <div>
          <dt>Also Read</dt>
          <dd>
            <Link prefetch={false} href={doc.related.href}>
              {doc.related.name}
            </Link>
          </dd>
        </div>
      </dl>
    </PageHero>
  );
}
