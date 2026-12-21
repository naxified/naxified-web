import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/shared/CountUp/CountUp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PARTNER_FACES, PARTNER_REVIEW, PARTNER_STATS } from "@/content/partners/team";
import { constellation } from "@/lib/partnerMotion";
import { ROUTES } from "@/lib/routes";
import { Icon } from "../Icon";

// The faces' constellation (constellation, in steps from one face to the next), the centre of a face from its
// corner (a face is about 1.3 steps wide) and the lines' canvas.
const SKY = constellation(PARTNER_FACES.length);
const STAR_C = 0.66;
const SKY_W = Math.max(...SKY.stars.map((s) => s.x)) + 2 * STAR_C;
const SKY_H = Math.max(...SKY.stars.map((s) => s.y)) + 2 * STAR_C;
const QUOTE_WORDS = PARTNER_REVIEW.quote.split(" ");

// A Real Team Behind Your Clients: the team's faces and a link to meet them, beside four figures (counting up
// as they come into view) and a review. Once seen (RevealOnView), the faces appear as a constellation joined by
// lines and gather into their row, and the review lights its stars and is written in word by word.
export function PartnerTeam() {
  return (
    <section className="n-sec wh" aria-label="Who you partner with">
      <div className="n-w">
        <RevealOnView items=".pt-faces, .pt-q" margin="-25%" />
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
              {PARTNER_FACES.map((member, i) => {
                const star = SKY.stars[i]!;
                return (
                  <Image
                    key={member.name}
                    src={member.photo}
                    alt=""
                    sizes="60px"
                    style={{ objectPosition: member.focus, "--fx": star.dx, "--fy": star.dy, "--k": i } as CSSProperties}
                  />
                );
              })}
              {/* the constellation's lines, in steps from one face to the next (gone once the faces have gathered) */}
              <svg className="pt-sky" viewBox={`0 0 ${SKY_W} ${SKY_H}`} style={{ "--w": SKY_W, "--h": SKY_H } as CSSProperties}>
                {SKY.links.map(([a, b], k) => (
                  <line
                    key={`${a}-${b}`}
                    x1={SKY.stars[a]!.x + STAR_C}
                    y1={SKY.stars[a]!.y + STAR_C}
                    x2={SKY.stars[b]!.x + STAR_C}
                    y2={SKY.stars[b]!.y + STAR_C}
                    pathLength={1}
                    style={{ "--k": k } as CSSProperties}
                  />
                ))}
              </svg>
            </div>
            <Link prefetch={false} className="n-link" href={`${ROUTES.about}#team`}>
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
              {/* word by word, so the review can be written in as it plays */}
              <blockquote>
                {QUOTE_WORDS.map((word, k) => (
                  <span key={k} style={{ "--k": k } as CSSProperties}>
                    {k < QUOTE_WORDS.length - 1 ? `${word} ` : word}
                  </span>
                ))}
              </blockquote>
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
