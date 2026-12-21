import Image from "next/image";
import type { FaqItem } from "@/content/home/faq";
import { FaqAccordion } from "./FaqAccordion";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { SITE } from "@/content/site";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge/VerifiedBadge";

// 10 FAQ: questions on the right, a talk-to-Habib card on the left.
type FaqProps = { items: FaqItem[] };

export function Faq({ items }: FaqProps) {
  return (
    <section className="g-faq" id="faq">
      <div className="wrap">
        <div className="side">
          <span className="g-label">
            <i className="g-dia" />
            FAQ
          </span>
          <h2 className="g-h2">
            Good Questions,{" "}
            <span className="it" data-two>
              Straight Answers.
            </span>
          </h2>
          <p className="g-p">What clients usually ask before a project starts. Anything else, ask Habib directly.</p>
          <div className="ct hz au">
            <span className="hz-fx" aria-hidden="true">
              <span className="beam">
                <i />
                <i />
                <i />
              </span>
              <span className="gr" />
              <span className="ln" />
            </span>
            <div className="who">
              <span className="ph">
                <Image sizes="64px" src={founderHabibFace} alt="Habib, founder of Naxified" />
                <i className="wa">
                  <Image src={toolsWhatsapp} alt="" />
                </i>
              </span>
              <div>
                <b className="vfn">
                  Habib
                  <VerifiedBadge className="vfb" label="Verified" />
                </b>
                <span>Founder, Naxified</span>
              </div>
            </div>
            <h3>
              Prefer To <span className="it">Talk?</span>
            </h3>
            <p>Skip the form. Message Habib on WhatsApp, or email the studio.</p>
            <a className="btn btn-glow" href={SITE.links.whatsapp} target="_blank" rel="noopener" aria-label="Chat with Habib on WhatsApp (opens in a new tab)">
              Chat On WhatsApp
              <span className="ic lg">
                <Image src={toolsWhatsapp} alt="" />
              </span>
            </a>
            <ul className="rows">
              <li>
                <a href={SITE.links.email}>
                  <span className="bx">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-mail" />
                    </svg>
                  </span>
                  <span className="t">
                    <em>Email The Studio</em>
                    {SITE.email}
                  </span>
                  <svg className="ar" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
