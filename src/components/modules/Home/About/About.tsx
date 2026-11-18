import Image from "next/image";
import founderHabibMic from "@/assets/home/founder/habib-mic.jpg";
import workGpaHero from "@/assets/home/work/gpa-hero.jpg";

export function About() {
  return (
    <section className="g-state" id="about">
      <h2 className="sr-only">About Naxified</h2>
      <div className="wrap">
        <span className="g-label">
          <i className="g-dia" />
          About Naxified
        </span>
        <p className="big">
          We&apos;re a design, development and growth agency{" "}
          <span className="pill">
            <Image sizes="132px" src={founderHabibMic} alt="Habib, founder of Naxified" style={{ objectPosition: "50% 38%" }} />
          </span>{" "}
          that builds websites your customers trust, grows them organically with SEO{" "}
          <span className="pill">
            <Image sizes="132px" src={workGpaHero} alt="GPA LLP website designed and built by Naxified" style={{ objectPosition: "0 0" }} />
          </span>{" "}
          and automates your customer journey, from the first visit to the final sale.
        </p>
      </div>
    </section>
  );
}
