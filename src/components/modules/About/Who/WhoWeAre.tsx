import Image from "next/image";
import { TEAM } from "@/content/about/team";
import { ReadLight } from "./ReadLight";

const LEAD =
  "We’re designers, developers and growth specialists. We shape how businesses look, build the websites and software they run on, and set up the search and automation that bring clients in.";
const REST = "We take your project from the first call to launch day, and keep improving it after.";

// The faces shown beside the statement, and how many more the team has.
const FACES = TEAM.slice(0, 5);

// 2 Who we are: the studio in one statement (its four numbers moved to the banner, asked by the client). The
// words light up as it is read down the screen, and the team's faces sit under the label, leading to the team.
export function WhoWeAre() {
  const lead = LEAD.split(" ");
  const rest = REST.split(" ");
  return (
    <section className="xa-who" id="about">
      <div className="ax-w">
        <div className="gr">
          <div className="xa-wl">
            <span className="xa-lb">
              <i className="g-dia" />
              Who We Are
            </span>
            <a className="xa-crew" href="#team">
              <span className="fc" aria-hidden="true">
                {FACES.map((member) => (
                  <Image key={member.name} src={member.photo} alt="" sizes="44px" style={member.focus ? { objectPosition: member.focus } : undefined} />
                ))}
                <b>+{TEAM.length - FACES.length}</b>
              </span>
              <span className="tx">
                <strong>{TEAM.length} Specialists, One Team</strong>
                <small>Meet the people behind your project</small>
              </span>
            </a>
          </div>
          <ReadLight>
            <p className="st">
              {lead.map((word, i) => (
                <span key={`l${i}`}>
                  {i > 0 && " "}
                  <span className="w">{word}</span>
                </span>
              ))}{" "}
              <span className="mu">
                {rest.map((word, i) => (
                  <span key={`r${i}`}>
                    {i > 0 && " "}
                    <span className="w">{word}</span>
                  </span>
                ))}
              </span>
            </p>
          </ReadLight>
        </div>
      </div>
    </section>
  );
}
