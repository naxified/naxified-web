import Image from "next/image";
import { HOME_FAQ } from "@/content/home/faq";
import { FaqAccordion } from "./FaqAccordion";
import founderHabibFace from "@/assets/home/founder/habib-face.jpg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";

// 10 FAQ: questions on the right, a talk-to-Habib card on the left.
export function Faq() {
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
                  <svg className="vfb" viewBox="0 0 24 24" role="img" aria-label="Verified">
                    <path
                      fill="#1D9BF0"
                      d="M14.43 2.92Q17.60 2.30 18.65 5.35Q21.70 6.40 21.08 9.57Q23.20 12.00 21.08 14.43Q21.70 17.60 18.65 18.65Q17.60 21.70 14.43 21.08Q12.00 23.20 9.57 21.08Q6.40 21.70 5.35 18.65Q2.30 17.60 2.92 14.43Q0.80 12.00 2.92 9.57Q2.30 6.40 5.35 5.35Q6.40 2.30 9.57 2.92Q12.00 0.80 14.43 2.92Z"
                    />
                    <path d="M7.6 12.4l3 3 5.8-6.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </b>
                <span>Founder, Naxified</span>
              </div>
            </div>
            <h3>
              Prefer To <span className="it">Talk?</span>
            </h3>
            <p>Skip the form. Message Habib on WhatsApp, or email the studio.</p>
            <a
              className="btn btn-glow"
              href="https://wa.me/14786549481?text=Hi%20Habib%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20project."
              target="_blank"
              rel="noopener"
              aria-label="Chat with Habib on WhatsApp (opens in a new tab)"
            >
              Chat On WhatsApp
              <span className="ic lg">
                <Image src={toolsWhatsapp} alt="" />
              </span>
            </a>
            <ul className="rows">
              <li>
                <a href="mailto:hello@naxified.com">
                  <span className="bx">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-mail" />
                    </svg>
                  </span>
                  <span className="t">
                    <em>Email The Studio</em>hello@naxified.com
                  </span>
                  <svg className="ar" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <FaqAccordion items={HOME_FAQ} />
      </div>
    </section>
  );
}
