import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { SEO_PLANS, type SeoPlan, type SeoPlanLogo } from "@/content/services/seoPlans";
import { ROUTES } from "@/lib/routes";
import { AnswerMock } from "./AnswerMock";
import { PLAN_LOGOS } from "./logos";
import { PlanPicker } from "./PlanPicker";
import { SearchMock } from "./SearchMock";

// the logos on each of the things one plan covers (Google Search, Google Maps, AI Answers)
const COVER_LOGOS: SeoPlanLogo[][] = [["google"], ["gmaps"], ["openai", "claude", "gemini"]];

function Check() {
  return (
    <svg aria-hidden="true">
      <use href="#i-check" />
    </svg>
  );
}

// The tab: the plan's logos, its name and what it covers.
function PlanTab({ plan }: { plan: SeoPlan }) {
  return (
    <>
      <span className="lg" aria-hidden="true">
        {plan.logos.map((logo) => (
          <span key={logo} className="lo">
            <Image src={PLAN_LOGOS[logo].src} alt="" />
          </span>
        ))}
      </span>
      <span className="nm">
        <b>{plan.label}</b>
        <small>{plan.covers}</small>
      </span>
    </>
  );
}

// The example beside each plan: a search, an AI answer, or both with what one plan covers.
function PlanStage({ plan }: { plan: SeoPlan }) {
  if (plan.id === "seo") return <SearchMock />;
  if (plan.id === "aeo") return <AnswerMock />;
  return (
    <>
      <div className="sp-two">
        <SearchMock compact />
        <AnswerMock compact />
      </div>
      <div className="sp-covers">
        <small>{plan.lookLabel}</small>
        <ul>
          {plan.look.map((item, index) => (
            <li key={item} style={{ "--i": index } as CSSProperties}>
              <span className="lg">
                {(COVER_LOGOS[index] ?? []).map((logo) => (
                  <Image key={logo} src={PLAN_LOGOS[logo].src} alt="" />
                ))}
              </span>
              {item}
              <Check />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

// The chosen plan: its example on the left, what it is, who it is for and where it starts on the right.
function PlanPanel({ plan }: { plan: SeoPlan }) {
  return (
    <div className={`sp-card sp-${plan.id}`}>
      <div className="sp-stage" aria-hidden="true">
        <span className="sp-ex">Example</span>
        <PlanStage plan={plan} />
      </div>
      <div className="sp-info">
        <small className="sp-k">{plan.label}</small>
        <h3>{plan.title}</h3>
        <p className="sr-only">
          {plan.lookLabel}: {plan.look.join(", ")}.
        </p>
        <small className="lb">Right For You If</small>
        <ul className="ft">
          {plan.rightFor.map((reason) => (
            <li key={reason}>
              <Check />
              {reason}
            </li>
          ))}
        </ul>
        <div className="st">
          <small>We Start With</small>
          <p>{plan.startWith}</p>
        </div>
        <Link prefetch={false} className="sp-go" href={ROUTES.contact}>
          <span>
            <small>Next Step</small>
            <b>{plan.next}</b>
          </span>
          <span className="n-go" aria-hidden="true">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}

// SEO & AEO, "SEO, AEO Or Both, Take What You Need." (asked by the client, in place of the artboard's three cards):
// a plan picker. SEO + AEO = SEO & AEO as three tabs, and under them the chosen plan beside a live example of where
// its buyers look, playing on its own while on screen (PlanPicker). The examples use a made-up business, marked as
// an example.
export function SeoPlans() {
  return (
    <PlanPicker
      ids={SEO_PLANS.map((plan) => plan.id)}
      tabs={SEO_PLANS.map((plan) => (
        <PlanTab key={plan.id} plan={plan} />
      ))}
      panels={SEO_PLANS.map((plan) => (
        <PlanPanel key={plan.id} plan={plan} />
      ))}
    />
  );
}
