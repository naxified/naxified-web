import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { OFFICES } from "@/content/contact/contact";
import { LocalTime } from "./LocalTime";

// 3 Where to find us: the two offices, each with its local time and directions. The head and both cards
// animate in once in view (RevealOnView; the styles in 04-animation-pass.css).
export function Offices() {
  return (
    <section className="xc-off" aria-labelledby="xc-off-h">
      <div className="xc-w">
        <div className="hd">
          <div>
            <span className="xc-lb">
              <i className="g-dia" />
              Our Locations
            </span>
            <h2 className="xc-h2" id="xc-off-h">
              Where To
              <br />
              <span className="xc-it">Find Us.</span>
            </h2>
          </div>
          <p>Meet us in Decatur, Georgia, or at our studio in Bangladesh. Working across both time zones, we keep your project moving every day.</p>
        </div>
        <div className="gr">
          {OFFICES.map((office) => (
            <article key={office.city}>
              <div className="tp">
                <span>
                  <Image src={office.flag} alt="" />
                  {office.country}
                </span>
                <LocalTime zone={office.timeZone} />
              </div>
              <h3>{office.city}</h3>
              <span className="xc-it">{office.line}</span>
              <div className="ad">
                <p>
                  <em>Address</em>
                  {office.address}
                </p>
                <a href={office.mapUrl} target="_blank" rel="noopener noreferrer">
                  Get Directions
                  <span className="sr-only"> to {office.city} (opens in a new tab)</span>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <RevealOnView items=".hd, article" />
    </section>
  );
}
