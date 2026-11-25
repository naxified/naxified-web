import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import type { CaseStudy } from "@/content/projects/caseStudies";

// 4 The full page: the whole homepage scrolls slowly on the left, the phone version stands beside it. A case
// study without a phone version shows the homepage alone, across the column. Once seen, the screens come in and the
// homepage starts scrolling from its top (RevealOnView; the styles in 06-anim2.css), so the site-wide reveal leaves
// them.
export function FullPage({ study }: { study: CaseStudy }) {
  const { fullPage } = study;
  return (
    <section className="p-dk hz s-hz dkx">
      <span className="hz-fx" aria-hidden="true">
        <span className="gr" />
      </span>
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag dk">The Full Page</span>
            <h2 className="s-h2">
              Every Section,
              <span className="it" data-two="">
                {fullPage.phone ? "Desktop And Mobile." : "Top To Bottom."}
              </span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">
              {fullPage.phone
                ? "The full homepage scrolls on the left. Every section was designed for phones first, where most visitors arrive."
                : "The full homepage scrolls past, section by section, as a visitor reads it from the first screen down."}
            </p>
          </div>
        </div>
        <div className={fullPage.phone ? "p-show" : "p-show solo"} data-no-reveal>
          <div className="p-tall">
            <div className="qin">
              <Image
                src={fullPage.screen}
                alt={fullPage.screenAlt}
                sizes={
                  fullPage.phone
                    ? "(max-width: 1023px) calc(100vw - 64px), (max-width: 1180px) calc(100vw - 384px), 940px"
                    : "(max-width: 1360px) calc(100vw - 64px), 1264px"
                }
              />
            </div>
          </div>
          {fullPage.phone && (
            <div className="p-phone">
              <Image src={fullPage.phone} alt={fullPage.phoneAlt ?? ""} sizes="(max-width: 1023px) 300px, 280px" />
            </div>
          )}
        </div>
      </div>
      <RevealOnView items=".p-show" margin="-25%" />
    </section>
  );
}
