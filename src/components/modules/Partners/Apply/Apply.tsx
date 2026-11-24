import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { APPLICATION_STEPS } from "@/content/partners/form";
import { ApplyForm } from "./ApplyForm";

// Become A Partner In Two Minutes: what happens after applying, beside the application form (#apply, where the
// banner's and the program cards' buttons lead). Once seen (RevealOnView), the steps are counted off and the
// form lays itself out.
export function Apply() {
  return (
    <section className="n-sec wh pt-apsec" aria-labelledby="ap-h" id="apply">
      <RevealOnView items=".pt-nx, .pt-form" margin="-15%" />
      <div className="n-w pt-ap">
        <div className="lf n-r">
          <span className="s-tag">
            <i />
            Apply
          </span>
          <h2 className="n-h2" id="ap-h">
            Become A Partner
            <br />
            <span className="n-mu">In Two Minutes.</span>
          </h2>
          <p className="n-lead">Tell us a little about you. Habib reads every application and replies within one business day.</p>
          <ol className="pt-nx">
            {APPLICATION_STEPS.map((step, i) => (
              <li key={step.title}>
                <i>{i + 1}</i>
                <div>
                  <b>{step.title}</b>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="pt-form n-r">
          <ApplyForm />
        </div>
      </div>
    </section>
  );
}
