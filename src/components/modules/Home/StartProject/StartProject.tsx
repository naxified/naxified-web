import Image from "next/image";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SITE } from "@/content/site";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge/VerifiedBadge";

// 11 Closing CTA: contained Forest panel; heading, buttons and proof left, What Happens Next card right, contact strip below.
// Once in view, the proof and the three next steps come in one after another, and a light keeps running along the
// steps' divider (asked by the client; the CSS is in src/styles/home/11-animation-pass.css).
export function StartProject() {
  return (
    <section className="g-cta2" id="start" aria-labelledby="cta-h">
      <RevealOnView items=".nx, .pf" />
      <div className="wrap">
        <div className="pn ondark hz">
          <div className="hz-fx" aria-hidden="true">
            <i className="nx-gr" />
          </div>
          <div className="gr">
            <div className="lt">
              <span className="g-label">
                <i className="g-dia" />
                Start A Project
              </span>
              <h2 className="g-h2" id="cta-h">
                Have A Project
                <br />
                <span className="it">In Mind?</span>
              </h2>
              <p className="sub">
                Let&apos;s build a business people <b>recognize</b>, <b>trust</b> and <b>choose</b>.
              </p>
              <div className="bt">
                <a
                  className="btn btn-glow"
                  href={SITE.links.bookCall}
                  aria-label="Book A Free Call, 30 minutes with Habib (opens in a new tab)"
                  target="_blank"
                  rel="noopener"
                >
                  Book A Free Call
                  <span className="ic ph">
                    <Image sizes="64px" src={founderHabibFace} alt="" />
                  </span>
                </a>{" "}
                <a
                  className="btn btn-ghost"
                  href={SITE.links.whatsapp}
                  target="_blank"
                  rel="noopener"
                  aria-label="Chat On WhatsApp with Habib (opens in a new tab)"
                >
                  Chat On WhatsApp
                  <span className="ic lg">
                    <Image src={toolsWhatsapp} alt="" />
                  </span>
                </a>
              </div>
              <div className="pf">
                <span className="av" aria-hidden="true">
                  <Image sizes="48px" src={avatarsA1} alt="" />
                  <Image sizes="48px" src={avatarsA4} alt="" />
                  <Image sizes="48px" src={avatarsA5} alt="" />
                  <Image sizes="48px" src={avatarsA2} alt="" />
                </span>{" "}
                <span className="tx">
                  <span className="st" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                  <span>
                    <b>130+</b> five-star reviews from clients in 6 countries
                  </span>
                </span>
              </div>
            </div>
            <div className="nx">
              <span className="k">What Happens Next</span>
              <ol>
                <li>
                  <i>01</i>
                  <div>
                    <b>Book A Free Call</b>
                    <p>30 minutes with Habib on your goals and timeline.</p>
                  </div>
                </li>
                <li>
                  <i>02</i>
                  <div>
                    <b>Get A Clear Proposal</b>
                    <p>A fixed scope and quote, so you know the cost.</p>
                  </div>
                </li>
                <li>
                  <i>03</i>
                  <div>
                    <b>We Design And Build</b>
                    <p>You approve each step, from design to launch.</p>
                  </div>
                </li>
              </ol>
              <p className="ft">
                <VerifiedBadge className="ico" />
                No commitment. The first call is free.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
