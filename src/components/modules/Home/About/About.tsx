import Image from "next/image";
import founderHabibMic from "@/assets/home/founder/habib-mic.webp";
import workGpaHero from "@/assets/home/work/gpa-hero.webp";
import { StatementHighlight } from "./StatementHighlight";

const words = (text: string) => text.split(" ");

// 2 About: the statement pins in place while a highlight moves through it word by word.
export function About() {
  return (
    <section className="g-state" id="about">
      <h2 className="sr-only">About Naxified</h2>
      <div className="wrap">
        <span className="g-label">
          <i className="g-dia" />
          About Naxified
        </span>
        <StatementHighlight
          parts={[
            ...words("We're a design, development and growth agency"),
            <span className="pill" key="founder">
              <Image sizes="132px" src={founderHabibMic} alt="Habib, founder of Naxified" style={{ objectPosition: "50% 38%" }} />
            </span>,
            ...words("that builds websites your customers trust, grows them organically with SEO"),
            <span className="pill" key="work">
              <Image sizes="132px" src={workGpaHero} alt="GPA LLP website designed and built by Naxified" style={{ objectPosition: "0 0" }} />
            </span>,
            ...words("and automates your customer journey, from the first visit to the final sale."),
          ]}
        />
      </div>
    </section>
  );
}
