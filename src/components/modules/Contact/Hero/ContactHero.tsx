import Image from "next/image";
import Link from "next/link";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { ROUTES } from "@/lib/routes";
import { ContactForm } from "./ContactForm";

const NEXT = [
  { title: "We Reply", text: "With a few questions or times to talk." },
  { title: "A Free 30 Minute Call", text: "Your goals, pages, platform and timeline." },
  { title: "A Clear Proposal", text: "A written scope, timeline and fixed quote." },
];

// 1 The contact banner from the artboard: the promise, what happens next and the review proof on the left, the
// project form on the right. Once the form is on screen a light runs round its edge (RevealOnView; the styles
// in 05-anim2.css); its fields never move.
export function ContactHero() {
  return (
    <section className="xc-hero">
      <div className="xc-w gr">
        <div className="lt">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link prefetch={false} href={ROUTES.home}>
              Home
            </Link>
            <svg className="ico" aria-hidden="true">
              <use href="#i-chevron-right" />
            </svg>
            <span aria-current="page">Contact Us</span>
          </nav>
          <h1>
            Let&apos;s Talk About
            <br />
            <span className="xc-it">Your Project.</span>
          </h1>
          <p className="ld">
            Tell us what you&apos;re building and what it needs to do. Habib reads every message and replies with honest advice and clear next steps.
          </p>
          <div className="xc-nx">
            <span>What Happens Next</span>
            <ol>
              {NEXT.map((step, i) => (
                <li key={step.title}>
                  <i>{i + 1}</i>
                  <div>
                    <b>{step.title}</b>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="xc-pf">
            <span className="av" aria-hidden="true">
              <Image src={avatarsA1} alt="" sizes="36px" />
              <Image src={avatarsA4} alt="" sizes="36px" />
              <Image src={avatarsA5} alt="" sizes="36px" />
              <Image src={avatarsA2} alt="" sizes="36px" />
            </span>
            <span className="tx">
              <span className="g-stars" role="img" aria-label="Five stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                ))}
              </span>
              <span>
                <b>130+</b> five-star reviews from clients in 6 countries
              </span>
            </span>
          </div>
        </div>
        <div className="xc-form" id="form">
          <ContactForm />
        </div>
      </div>
      <RevealOnView items=".xc-form" />
    </section>
  );
}
