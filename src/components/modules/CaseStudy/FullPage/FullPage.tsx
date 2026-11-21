import Image from "next/image";
import type { CaseStudy } from "@/content/projects/caseStudies";

// 4 The full page: the whole homepage scrolls slowly on the left, the phone version stands beside it.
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
                Desktop And Mobile.
              </span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">The full homepage scrolls on the left. Every section was designed for phones first, where most visitors arrive.</p>
          </div>
        </div>
        <div className="p-show">
          <div className="p-tall">
            <div className="qin">
              <Image src={fullPage.screen} alt={fullPage.screenAlt} sizes="(max-width: 1180px) calc(100vw - 64px), 940px" />
            </div>
          </div>
          <div className="p-phone">
            <Image src={fullPage.phone} alt={fullPage.phoneAlt} sizes="(max-width: 1180px) 300px, 280px" />
          </div>
        </div>
      </div>
    </section>
  );
}
