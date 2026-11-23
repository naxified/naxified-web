import Image from "next/image";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { CONTACT_FAQ } from "@/content/contact/contact";
import { SITE } from "@/content/site";
import { ContactFaq } from "./ContactFaq";

// 4 Questions before you write: the common questions beside a way to ask on WhatsApp. Both sides animate in
// once in view (RevealOnView; the styles in 04-animation-pass.css).
export function ContactQuestions() {
  return (
    <section className="xc-faq" aria-labelledby="xc-faq-h">
      <div className="xc-w gr">
        <div className="lt">
          <span className="xc-lb">
            <i className="g-dia" />
            FAQ
          </span>
          <h2 className="xc-h2" id="xc-faq-h">
            Questions Before
            <br />
            <span className="xc-it">You Write?</span>
          </h2>
          <p>Quick answers to what clients ask most. For anything else, use the form or message us on WhatsApp.</p>
          <a className="btn btn-white" href={SITE.links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Ask on WhatsApp (opens in a new tab)">
            Ask On WhatsApp
            <span className="ic lg">
              <Image src={toolsWhatsapp} alt="" />
            </span>
          </a>
        </div>
        <ContactFaq items={CONTACT_FAQ} />
      </div>
      <RevealOnView items=".lt, .xc-acc" />
    </section>
  );
}
