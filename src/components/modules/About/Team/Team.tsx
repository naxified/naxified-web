import Image from "next/image";
import Link from "next/link";
import { TEAM, type TeamMember } from "@/content/about/team";
import { ROUTES } from "@/lib/routes";
import { TeamSlider } from "./TeamSlider";

const pad = (n: number) => String(n).padStart(2, "0");
const NAMES = TEAM.map((member) => member.name);

function Member({ member, number }: { member: TeamMember; number: number }) {
  return (
    <div className="xs-c" role="listitem">
      <Image
        src={member.photo}
        alt={`${member.name}, ${member.fullRole ?? member.role} at Naxified`}
        sizes="(max-width: 640px) 78vw, 380px"
        draggable={false}
        style={member.focus ? { objectPosition: member.focus } : undefined}
      />
      <span className="no" aria-hidden="true">
        {pad(number)}
      </span>
      <span className="dc">{member.department}</span>
      <div className="cp">
        <h3>{member.name}</h3>
        <p>{member.role}</p>
      </div>
    </div>
  );
}

// 5 Our team (asked by the client): the heading over a row of portraits. With JavaScript the stretch pins and
// the row slides from right to left as the page scrolls, the card in the middle full size and in colour, a
// counter and a bar showing how far through the team the visitor is (TeamSlider). Without it the row scrolls
// sideways.
export function Team() {
  return (
    <section className="xt-tm" id="team" aria-labelledby="xt-h">
      <TeamSlider names={NAMES}>
        <div className="ax-w xs-hd">
          <div>
            <span className="xa-lb">
              <i className="g-dia" />
              Our Team
            </span>
            <h2 className="xa-h2" id="xt-h">
              The People Behind <span className="xa-it">Your Project.</span>
            </h2>
          </div>
          <div className="xs-ld">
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
        </div>
        <div className="xs-tr" role="list" aria-label="Naxified team">
          {TEAM.map((member, i) => (
            <Member key={member.name} member={member} number={i + 1} />
          ))}
        </div>
        <div className="ax-w xs-ft" aria-hidden="true">
          <span className="xs-ct">
            <b>01</b>
            <small>/{pad(TEAM.length)}</small>
            <span>{NAMES[0]}</span>
          </span>
          <span className="xs-bar">
            <i />
          </span>
        </div>
      </TeamSlider>
    </section>
  );
}
