import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import projectCohen from "@/assets/projects/cohen.webp";
import { CountUp } from "@/components/shared/CountUp/CountUp";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { EARNINGS_EXAMPLE, REPORT_EXAMPLE } from "@/content/partners/example";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { Icon } from "../Icon";

// a bar's height, and its place in the row (for the order the bars fill up in)
const bar = (h: number, i: number) => ({ "--h": `${h}%`, "--i": i }) as CSSProperties;

// Partner With Us: the artboard's banner (.n-sh), with the two programs side by side underneath: a client
// website previewed under the partner's own brand, and an example of a year's affiliate earnings. The banner
// keeps the service pages' moving light (HeroLight); the two pictures come to life once seen (RevealOnView marks
// them "in"): the bars fill up, the year's total counts up and the referrals slide in. With a mouse, the client
// website scrolls down while the pointer rests on it.
export function PartnersHero() {
  const e = EARNINGS_EXAMPLE;
  return (
    <section className="n-sh n-shx pt-hero" aria-labelledby="h1">
      <HeroLight />
      <RevealOnView items=".pt-hw, .pt-ha" margin="-4%" />
      <div className="n-w">
        <nav className="n-crumb" aria-label="Breadcrumb">
          <Link prefetch={false} href={ROUTES.home}>
            Home
          </Link>
          <i aria-hidden="true" />
          <b aria-current="page">Partnership</b>
        </nav>
        <span className="s-tag">
          <i />
          Naxified Partner Program
        </span>
        <h1 className="n-h1" id="h1">
          Partner With Us.
          <br />
          <span className="n-mu">Resell Or Refer.</span>
        </h1>
        <div className="rw">
          <p className="n-lead">
            Agencies resell our design, development and growth work under their own brand. Anyone else can refer a business and earn 20% of its first project.
            Both are free to join.
          </p>
          <div className="rt">
            <div className="n-acts">
              <a className="btn btn-forest" href="#apply">
                Become A Partner
                <span className="ic">
                  <Icon name="arrow-up-right" />
                </span>
              </a>
              <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                Book A Partner Call
                <span className="ic">
                  <Icon name="calendar-check" />
                </span>
              </a>
            </div>
            <div className="n-trust">
              <span className="n-avs" aria-hidden="true">
                {[avatarsA1, avatarsA4, avatarsA5, avatarsA2].map((photo) => (
                  <Image key={photo.src} src={photo} alt="" sizes="34px" />
                ))}
              </span>
              <span>
                <span className="n-stars" role="img" aria-label="Five stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star-f" />
                  ))}
                </span>
                <br />
                <b>130+ five-star reviews</b> from clients in 6 countries
              </span>
            </div>
          </div>
        </div>

        <div className="pt-hv">
          <div className="pt-hw">
            <div className="pt-fr">
              <div className="pt-bar">
                <i />
                <i />
                <i />
                <span className="u">
                  <Icon name="lock" />
                  <span className="ut">preview.youragency.com</span>
                </span>
                <span className="pt-chip">
                  <Icon name="eye-off" />
                  No Naxified Credits
                </span>
              </div>
              <div className="pt-site">
                <div className="pt-snav">
                  <span className="pt-ylogo">
                    <b />
                    Your Agency
                  </span>
                  <span className="sep" />
                  <span className="pj">
                    Client Website<small>Homepage · Round 2</small>
                  </span>
                  <span className="cm">
                    <Icon name="message-circle" />3 Comments
                  </span>
                  <span className="bt">
                    <Icon name="check" />
                    Approve
                  </span>
                </div>
                <div className="pt-shot">
                  <Image
                    src={projectCohen}
                    alt="A client website built by Naxified and delivered under a partner's brand"
                    sizes="(max-width: 1100px) calc(100vw - 72px), 700px"
                  />
                </div>
              </div>
            </div>
            <div className="pt-rep">
              <span className="pt-ylogo sm">
                <b />
                Your Agency
              </span>
              <small>{REPORT_EXAMPLE.title}</small>
              <div className="pt-rep-n">
                <b>{REPORT_EXAMPLE.figure}</b>
                <span>{REPORT_EXAMPLE.label}</span>
              </div>
              <div className="pt-spark" aria-hidden="true">
                {REPORT_EXAMPLE.spark.map((h, i) => (
                  <i key={i} style={bar(h, i)} />
                ))}
              </div>
              <em>Prepared by Your Agency</em>
            </div>
            <span className="pt-tab">
              <span className="n-ic sm">
                <Icon name="briefcase" />
              </span>
              <span>
                White Label Partner<small>Your brand on everything</small>
              </span>
            </span>
          </div>

          <div className="pt-ha">
            <div className="pt-ha-top">
              <span className="n-k">Affiliate Earnings</span>
              <span className="pt-ex">Example</span>
            </div>
            <div className="pt-ha-n">
              <span className="cur">$</span>
              <span className="sr-only">{e.total.toLocaleString("en-US")}</span>
              <CountUp value={e.total} grouped />
            </div>
            <p>{e.note}</p>
            <div className="pt-ref">
              <Icon name="link" />
              <span>{e.link}</span>
              <b>Copy Link</b>
            </div>
            <div className="pt-bars" aria-hidden="true">
              {e.bars.map((h, i) => (
                <i key={i} className={i === e.now ? "on" : i > e.now ? "nx" : undefined} style={bar(h, i)} />
              ))}
            </div>
            <div className="pt-mo" aria-hidden="true">
              {e.months.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
            <ul className="pt-refs">
              {e.referrals.map((r, i) => (
                <li key={r.service} style={{ "--i": i } as CSSProperties}>
                  <span className="n-ic sm dk">
                    <Icon name={r.icon} />
                  </span>
                  <span>
                    <b>{r.service}</b>
                    <small>{r.source}</small>
                  </span>
                  <span className={r.status === "Paid" ? "pt-st pd" : "pt-st pn"}>{r.status}</span>
                  <em>{r.amount}</em>
                </li>
              ))}
            </ul>
            <span className="pt-pct">
              <b>20%</b>Commission
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
