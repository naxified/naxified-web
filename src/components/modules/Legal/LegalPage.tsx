import type { LegalDocument } from "@/content/legal/types";
import { LegalContact } from "./Contact/LegalContact";
import { LegalArticle } from "./Document/LegalArticle";
import { LegalContents } from "./Document/LegalContents";
import { LegalHero } from "./Hero/LegalHero";

// A legal page (Privacy Policy, Terms Of Use). There is no artboard for these: the inner pages' banner, then the
// document in a comfortable reading width with its contents held beside it on a laptop, then a panel to ask
// about it. The page's styles are in src/styles/legal/.
export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <LegalHero doc={doc} />
      <div className="lg-doc">
        <div className="zwrap lg-grid">
          <div className="lg-side">
            <LegalContents sections={doc.sections.map(({ id, title }) => ({ id, title }))} related={doc.related} />
          </div>
          <LegalArticle doc={doc} />
        </div>
      </div>
      <LegalContact doc={doc} />
    </>
  );
}
