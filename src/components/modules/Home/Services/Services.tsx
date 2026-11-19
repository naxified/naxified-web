import { ServiceTabs } from "./ServiceTabs";
import { UiUxPanel } from "./panels/UiUxPanel";
import { DevelopmentPanel } from "./panels/DevelopmentPanel";
import { BrandPanel } from "./panels/BrandPanel";
import { SeoPanel } from "./panels/SeoPanel";
import { AutomationPanel } from "./panels/AutomationPanel";

// 3 Services: five services on the left, the selected one shown in full on the right.
export function Services() {
  return (
    <section className="g-svc n-sv7" id="services">
      <div className="wrap">
        <div className="g-head">
          <div>
            <span className="g-label">
              <i className="g-dia" />
              Services
            </span>
            <h2 className="g-h2">
              What We Do.
              <br />
              <span className="it n-glow" data-two>
                From Design To Automation.
              </span>
            </h2>
          </div>
          <p className="g-p">
            We design and build websites people trust, help the right customers find them through SEO, then automate what happens after they get in touch.
            Choose a service to see the work behind it.
          </p>
        </div>
        <ServiceTabs
          panels={[<UiUxPanel key="ux" />, <DevelopmentPanel key="dev" />, <BrandPanel key="brand" />, <SeoPanel key="seo" />, <AutomationPanel key="auto" />]}
        />
        {/* The room the tabs stay pinned through while the page scroll moves from service to service (CSS). */}
        <div className="sv-pin-space" aria-hidden="true" />
      </div>
    </section>
  );
}
