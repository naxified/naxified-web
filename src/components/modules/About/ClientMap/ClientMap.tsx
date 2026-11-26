import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { LiveMap } from "./LiveMap";

// 7 International client base: the six countries on a live map (asked by the client, in place of the globe): flights
// leave the studio for each country in turn as the map scrolls into view, and each country's card carries its local
// time.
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
        <LiveMap />
      </div>
      <RevealOnView items=".ab-lm-map, .ab-lm-list li" margin="-15%" />
    </section>
  );
}
