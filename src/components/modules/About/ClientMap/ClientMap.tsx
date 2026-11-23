import Image from "next/image";
import { CLIENT_COUNTRIES } from "@/content/about/clientCountries";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { ClientGlobe } from "./ClientGlobe";

// 7 International client base: the six countries, and a turning globe on which the studio calls them all at once (asked
// by the client, after Hostinger's; the artboard had a flat dotted map). The countries slide in one after another as
// the list scrolls into view (asked by the client).
export function ClientMap() {
  return (
    <section className="xa-mp ondark" id="clients">
      <div className="ax-w">
        <div className="hd">
          <span className="xa-lb">
            <i className="g-dia" />
            International Client Base
          </span>
          <h2 className="xa-h2">
            Trusted By Clients In
            <br />
            <span className="xa-it">Six Countries.</span>
          </h2>
          <p>From our studio in Bangladesh and our office in Georgia, we work with businesses on four continents and book calls in their business hours.</p>
        </div>
        <div className="bd">
          <ul className="cl" aria-label="Countries where Naxified has clients">
            {CLIENT_COUNTRIES.map((c) => (
              <li key={c.code} data-country={c.code}>
                <Image src={c.flag} alt="" />
                <b>{c.name}</b>
                <span>{c.region}</span>
              </li>
            ))}
          </ul>
          <ClientGlobe />
        </div>
      </div>
      <RevealOnView items=".cl li" margin="-10%" />
    </section>
  );
}
