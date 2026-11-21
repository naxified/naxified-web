import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { TEAM, type TeamMember } from "@/content/about/team";
import { ROUTES } from "@/lib/routes";
import { TeamDeck } from "./TeamDeck";

const pad = (n: number) => String(n).padStart(2, "0");
const NAMES = TEAM.map((member) => member.name);

function Member({ member, number, delay }: { member: TeamMember; number: number; delay: number }) {
  return (
    <div className="m" role="listitem" data-n={number} style={{ "--d": `${delay}ms` } as CSSProperties}>
      <div className="in">
        <Image
          src={member.photo}
          alt={`${member.name}, ${member.fullRole ?? member.role} at Naxified`}
          sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 345px"
          draggable={false}
          style={member.focus ? { objectPosition: member.focus } : undefined}
        />
        <span className="tb" aria-hidden="true" />
        <span className="bd" aria-hidden="true" />
        <div className="cp">
          <h3>{member.name}</h3>
          <p>{member.role}</p>
          <div className="rw">
            <span className="no">
              {pad(number)}
              <small>/{pad(TEAM.length)}</small>
            </span>
            <span className="dc">{member.department}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5 Our team: the heading sticks on the left beside the whole team as a stack of cards, the front card
// sliding away one after another as the page scrolls (TeamDeck, asked by the client). Without JavaScript the
// portraits run down two offset columns (odd numbers left, even right), each rising in as it scrolls into view.
export function Team() {
  const columns = [0, 1].map((column) => TEAM.map((member, i) => ({ member, number: i + 1 })).filter((_, i) => i % 2 === column));
  return (
    <section className="xt-tm" id="team" aria-labelledby="xt-h">
      <div className="ax-w">
        <div className="xt-gr">
          <div className="xt-l">
            <span className="xa-lb">
              <i className="g-dia" />
              Our Team
            </span>
            <h2 className="xa-h2" id="xt-h">
              The People Behind
              <br />
              <span className="xa-it">Your Project.</span>
            </h2>
            <p>Meet the strategists, designers, developers and growth specialists who will plan, build and grow your project.</p>
            <Link className="btn btn-forest" href={ROUTES.contact}>
              Start A Project
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
          </div>
          <TeamDeck count={TEAM.length} names={NAMES}>
            <div className="xt-r" role="list" aria-label="Naxified team">
              {columns.map((column, c) => (
                <div className="xt-c" key={c}>
                  {column.map(({ member, number }, i) => (
                    <Member key={member.name} member={member} number={number} delay={(i % 2) * 120} />
                  ))}
                </div>
              ))}
            </div>
          </TeamDeck>
        </div>
      </div>
      <RevealOnView items=".m" />
    </section>
  );
}
