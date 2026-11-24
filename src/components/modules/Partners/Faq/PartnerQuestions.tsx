import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { PARTNER_FAQ } from "@/content/partners/faq";
import { SITE } from "@/content/site";
import { Icon } from "../Icon";
import { PartnerFaq } from "./PartnerFaq";

// Questions About Partnering: the questions beside a card that offers a free call with Habib. Once seen
// (RevealOnView), the questions are written in and the card answers the call.
export function PartnerQuestions() {
  return (
    <section className="n-sec mi" aria-label="Frequently asked questions">
      <RevealOnView items=".n-faq" margin="-20%" />
      <div className="n-w n-faq">
        <div className="lf n-r">
          <span className="s-tag">
            <i />
            FAQ
          </span>
          <h2 className="n-h2">
            Questions About
            <br />
            <span className="n-mu">Partnering.</span>
          </h2>
          <div className="n-c wh">
            <span className="n-avs">
              <Image src={founderHabibFace} alt="" sizes="52px" style={{ width: 52, height: 52 }} />
            </span>
            <p>
              Still have a question?<small>Ask Habib on a free 30-minute call.</small>
            </p>
            <a href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer" aria-label="Book a free call (opens in a new tab)">
              <span className="n-go" aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
            </a>
          </div>
        </div>
        <PartnerFaq items={PARTNER_FAQ} />
      </div>
    </section>
  );
}
