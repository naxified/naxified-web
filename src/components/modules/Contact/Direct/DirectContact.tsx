import Image from "next/image";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SITE } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

// 2 Prefer to talk directly: email, phone or WhatsApp, and a free call, on the dark panel. The words and each
// way to reach us animate in once in view (RevealOnView; the styles in 04-animation-pass.css).
export function DirectContact() {
  return (
    <section className="xc-dir" aria-labelledby="xc-dir-h">
      <div className="xc-w">
        <div className="pn hz au ondark">
          <span className="hz-fx" aria-hidden="true">
            <span className="beam">
              <i />
              <i />
              <i />
            </span>
            <span className="gr" />
            <span className="ln" />
          </span>
          <div>
            <span className="xc-lb">
              <i className="g-dia" />
              Direct Contact
            </span>
            <h2 className="xc-h2" id="xc-dir-h">
              Prefer To Talk
              <br />
              <span className="xc-it">Directly?</span>
            </h2>
            <p className="ld">Skip the form and reach us the way that suits you. We book calls during your business hours, wherever you are.</p>
          </div>
          <ul>
            <li>
              <span className="bx">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-mail" />
                </svg>
              </span>
              <a className="tx" href={SITE.links.email}>
                <em>Email Us</em>
                <b>{SITE.email}</b>
              </a>
              <CopyEmail email={SITE.email} />
            </li>
            <li>
              <span className="bx">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
              </span>
              <a className="tx" href={SITE.links.phone}>
                <em>Call Or WhatsApp</em>
                <b>{SITE.phone}</b>
              </a>
              <a className="go" href={SITE.links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)">
                <Image src={toolsWhatsapp} alt="" style={{ width: 18, height: 18 }} />
              </a>
            </li>
            <li>
              <span className="bx">
                <Image src={founderHabibFace} alt="" sizes="44px" />
              </span>
              <a className="tx" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                <em>Book A Free Call</em>
                <b>30 Minutes With Habib</b>
              </a>
              <a
                className="go"
                href={SITE.links.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a free 30 minute call with Habib (opens in a new tab)"
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <RevealOnView items=".pn > div, .pn li" />
    </section>
  );
}
