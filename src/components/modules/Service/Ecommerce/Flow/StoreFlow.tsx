import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import svcKdTote from "@/assets/services/pages/kd-tote.webp";
import { ECOM_RECOVERY, ECOM_STAGES, ECOM_TEST_ORDER } from "@/content/services/ecomProcess";
import { StepStack } from "@/components/modules/Service/StepStack/StepStack";

function Icon({ name }: { name: string }) {
  return (
    <svg className="ico" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

// An item of a stage's picture that arrives when the stage is in front (--a, its order).
function In({ a, className = "", children }: { a: number; className?: string; children?: ReactNode }) {
  return (
    <span className={`sj-in ${className}`} style={{ "--a": a } as CSSProperties}>
      {children}
    </span>
  );
}

const CHECKS = [...ECOM_TEST_ORDER, ECOM_RECOVERY];
const PRODUCTS = [
  { name: "House Espresso", price: "$18", photo: svcKdBag },
  { name: "Takeaway Cup", price: "$6", photo: svcKdCup },
  { name: "Canvas Tote", price: "$24", photo: svcKdTote },
];

// What each stage looks like, drawn small.
function Picture({ index }: { index: number }) {
  if (index === 0)
    return (
      <span className="sj-plan">
        <In a={0} className="hd">
          <b>Store Plan</b>
          <small>Fixed price, agreed upfront</small>
        </In>
        {[
          ["Platform", "Shopify"],
          ["Catalog", "48 products, 6 collections"],
          ["Payments", "Cards, Apple Pay, Google Pay"],
          ["Shipping", "Local and nationwide rates"],
        ].map(([label, value], row) => (
          <In key={label} a={1 + row} className="row">
            <small>{label}</small>
            <b>{value}</b>
          </In>
        ))}
        <In a={6} className="sign">
          <Tick />
          Approved by you
        </In>
      </span>
    );
  if (index === 1)
    return (
      <span className="sj-shop">
        <In a={0} className="nav">
          <b>Kordal</b>
          <span>Shop</span>
          <span>Subscribe</span>
          <i>Cart (0)</i>
        </In>
        <In a={1} className="hero">
          <b>Fresh roast, every Tuesday.</b>
          <span className="cta">Shop Coffee</span>
        </In>
        <span className="grid">
          {PRODUCTS.map((product, at) => (
            <In key={product.name} a={2 + at} className="pd">
              <span className="ph">
                <Image src={product.photo} alt="" fill sizes="(max-width: 1023px) 25vw, 140px" />
              </span>
              <b>{product.name}</b>
              <small>{product.price}</small>
            </In>
          ))}
        </span>
        <In a={6} className="flt">
          Search And Filters
        </In>
      </span>
    );
  if (index === 2)
    return (
      <span className="sj-phone">
        <span className="scr">
          <In a={0} className="hd">
            <small>staging.yourstore.com</small>
            <b>Test order #T-07</b>
          </In>
          {CHECKS.map((check, at) => (
            <In key={check.name} a={1 + at} className="ck">
              <i>
                <Icon name={check.icon} />
              </i>
              <span>{check.name}</span>
              <em>
                <Tick />
              </em>
            </In>
          ))}
        </span>
      </span>
    );
  return (
    <span className="sj-live">
      <In a={0} className="url">
        <i />
        yourstore.com
        <b>Live</b>
      </In>
      <span className="ph">
        <Image src={svcKdCards} alt="" fill sizes="(max-width: 1023px) 60vw, 400px" />
      </span>
      <In a={2} className="note">
        <span className="ic">
          <Icon name="cart" />
        </span>
        <span>
          <small>Just now</small>
          <b>New order #1001 · $42.00</b>
        </span>
      </In>
      <In a={4} className="team">
        <Tick />
        Your team is trained and owns every account
      </In>
    </span>
  );
}

// E-commerce, "Four Steps To Your First Order" (asked by the client, after Website Design's stacked steps but richer):
// a stack of stage cards. On a laptop each card pins near the top and the next slides up over it; the one behind settles
// back, dims and is marked Done (StepStack writes --cover). As a card reaches its place it is marked "in": its picture
// builds itself (the plan you approve, the store's pages, test orders on a phone, the live store and its first order)
// and its approval is stamped. A large outline number sits behind each card's words. Below 1024px, without JavaScript
// and with reduced motion, the stages stand one under another, each complete.
export function StoreFlow() {
  return (
    <StepStack className="sk-stack">
      <div className="cs">
        {ECOM_STAGES.map((stage, index) => (
          <article key={stage.name} className={`cd p${index}`} style={{ "--k": index } as CSSProperties}>
            <span className="big" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="dn" aria-hidden="true">
              <Tick />
              Done
            </span>
            <div className="tx">
              <small className="sn">
                Step {String(index + 1).padStart(2, "0")} <i>/ 04</i>
              </small>
              <h3>{stage.name}</h3>
              <p>{stage.text}</p>
              <div className="pt">
                {stage.parts.map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </div>
              <div className="gt">
                <span className="ic">
                  <Tick />
                </span>
                <span>
                  <small>{stage.gate}</small>
                  <b>{stage.gateValue}</b>
                </span>
                <span className="stamp" aria-hidden="true">
                  {index === ECOM_STAGES.length - 1 ? "Live" : "Approved"}
                </span>
              </div>
            </div>
            <div className="vz" aria-hidden="true">
              <Picture index={index} />
            </div>
          </article>
        ))}
      </div>
      <p className="sk-ft">The store goes live only when every test order goes through.</p>
    </StepStack>
  );
}
