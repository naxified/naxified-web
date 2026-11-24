import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/shared/CountUp/CountUp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PARTNER_FACES, PARTNER_REVIEW, PARTNER_STATS } from "@/content/partners/team";
import { ROUTES } from "@/lib/routes";
import { Icon } from "../Icon";

// A Real Team Behind Your Clients: the team's faces and a link to meet them, beside four figures (counting up
// as they come into view) and a review. Once seen (RevealOnView), the faces join the row and the review is written.
export function PartnerTeam() {
  return (
    <section className="n-sec wh" aria-label="Who you partner with">
      <div className="n-w">
        <RevealOnView items=".pt-faces, .pt-q" margin="-12%" />
        <div className="pt-team">
          <div className="lf n-r">
            <span className="s-tag">
              <i />
              Who You Partner With
            </span>
            <h2 className="n-h2">
              A Real Team
              <br />
              <span className="n-mu" data-two="">
                Behind Your Clients.
              </span>
            </h2>
            <p className="n-lead">
              Designers, developers and growth specialists who have worked together since 2020. Your clients get the same care our own clients get.
            </p>
            <div className="pt-faces" aria-hidden="true">
              {PARTNER_FACES.map((member) => (
                <Image key={member.name} src={member.photo} alt="" sizes="60px" style={member.focus ? { objectPosition: member.focus } : undefined} />
              ))}
            </div>
            <Link className="n-link" href={`${ROUTES.about}#team`}>
              Meet The Team
              <Icon name="arrow-up-right" />
            </Link>
          </div>
          <div className="pt-stats">
            {PARTNER_STATS.map((stat, i) => (
              <div key={stat.label} className="n-r" style={{ "--d": i } as CSSProperties}>
                <b>
                  {/* the real figure for screen readers; the counting digits are decoration */}
                  <span className="sr-only">
                    {stat.value}
                    {stat.plus && "+"}
                  </span>
                  <CountUp value={stat.value} from={stat.from} />
                  {stat.plus && <sup aria-hidden="true">+</sup>}
                </b>
                <span>{stat.label}</span>
              </div>
            ))}
            <figure className="pt-q n-r" style={{ "--d": PARTNER_STATS.length } as CSSProperties}>
              <span className="n-stars" role="img" aria-label="Five stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star-f" />
                ))}
              </span>
              <blockquote>{PARTNER_REVIEW.quote}</blockquote>
              <figcaption>
                <Image src={PARTNER_REVIEW.photo} alt="" sizes="40px" />
                <span>
                  <b>{PARTNER_REVIEW.name}</b>
                  <small>Verified Review</small>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
