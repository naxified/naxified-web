import Image from "next/image";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { OFFICES } from "@/content/contact/contact";
import type { LegalDocument } from "@/content/legal/types";
import { SITE } from "@/content/site";

// 3 Questions: the dark panel the Contact page uses for "Prefer To Talk Directly?", with the ways to ask about
// this document: email, WhatsApp, or a letter to the US office. The xc-dir class gives it the same Night ground
// and horizon light as that panel (rules in the Home stylesheet); its layout is .lg-ask's.
export function LegalContact({ doc }: { doc: LegalDocument }) {
  const [office] = OFFICES;
  return (
    <section className="lg-ask xc-dir" aria-labelledby="lg-ask-h">
      <div className="zwrap">
        <div className="pn hz au ondark" data-reveal>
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
            <span className="s-tag dk">Ask Us</span>
            <h2 id="lg-ask-h">
              {doc.contact.title}
              <span className="it">{doc.contact.accent}</span>
            </h2>
            <p className="ld">{doc.contact.text}</p>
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
            </li>
            <li>
              <span className="bx">
                <Image src={toolsWhatsapp} alt="" style={{ width: 20, height: 20 }} />
              </span>
              <a className="tx" href={SITE.links.whatsapp} target="_blank" rel="noopener noreferrer">
                <em>WhatsApp Or Call</em>
                <b>{SITE.phone}</b>
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </li>
            {office && (
              <li>
                <span className="bx">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-map-pin" />
                  </svg>
                </span>
                <a className="tx" href={office.mapUrl} target="_blank" rel="noopener noreferrer">
                  <em>Write To Us</em>
                  <b>{SITE.legalName}</b>
                  <span className="ad">{office.address}</span>
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
