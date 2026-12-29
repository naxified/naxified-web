import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";

// 6 Why clients keep coming back: the four reasons they give in their reviews, drawn in one after another as they
// scroll into view (asked by the client).
export function WhyClients() {
  return (
    <section className="xa-why">
      <div className="ax-w gr">
        <div className="lt">
          <span className="xa-lb">
            <i className="g-dia" />
            Why Naxified
          </span>
          <h2 className="xa-h2">
            Why Clients
            <br />
            <span className="xa-it">Keep Coming Back.</span>
          </h2>
          <p>Clients come back for their second website, and agency partners send us project after project. These are the reasons they give.</p>
        </div>
        <ol>
          <li>
            <i>01</i>
            <h3>Fast, Clear Communication</h3>
            <p>Questions get quick answers, and you hear about progress before you have to ask. It is what clients mention most in their reviews.</p>
          </li>
          <li>
            <i>02</i>
            <h3>Patience With Every Revision</h3>
            <p>We refine the work until it feels right to you. Two clients said the same thing about it in their reviews: patience.</p>
          </li>
          <li>
            <i>03</i>
            <h3>A Fixed Quote Upfront</h3>
            <p>After a short call you get a written scope, a timeline and a fixed price. No surprises on the invoice.</p>
          </li>
          <li>
            <i>04</i>
            <h3>Built For You To Own</h3>
            <p>The website, code and design files are yours. Your team can update the content without waiting on us.</p>
          </li>
        </ol>
      </div>
      <RevealOnView items="ol > li" margin="-10%" />
    </section>
  );
}
