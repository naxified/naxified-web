import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import { ROUTES } from "@/lib/routes";
import clientsA2zEcomm from "@/assets/home/clients/a2z-ecomm.webp";
import clientsCmWholesale from "@/assets/home/clients/cm-wholesale.webp";
import clientsDavidsBarbershop from "@/assets/home/clients/davids-barbershop.webp";
import clientsFerranti from "@/assets/home/clients/ferranti.webp";
import clientsFluffyPuppy from "@/assets/home/clients/fluffy-puppy.webp";
import clientsKeturahHamilton from "@/assets/home/clients/keturah-hamilton.webp";
import clientsLiDanceForce from "@/assets/home/clients/li-dance-force.webp";
import clientsPartyRentals from "@/assets/home/clients/party-rentals.webp";
import clientsRamidara from "@/assets/home/clients/ramidara.webp";
import clientsRecoveryLounge from "@/assets/home/clients/recovery-lounge.webp";
import flagsAe from "@/assets/flags/ae.svg";
import flagsAu from "@/assets/flags/au.svg";
import flagsCa from "@/assets/flags/ca.svg";
import flagsGb from "@/assets/flags/gb.svg";
import flagsIe from "@/assets/flags/ie.svg";
import flagsUs from "@/assets/flags/us.svg";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import videoReviewsV3 from "@/assets/home/video-reviews/v3.webp";
import videoReviewsV5b from "@/assets/home/video-reviews/v5b.webp";
import videoReviewsV7 from "@/assets/home/video-reviews/v7.webp";
import bannerSky from "@/assets/banner/sky-meadow.webp";

const CLIENTS = [
  { image: clientsRamidara, alt: "ramidara logo" },
  { image: clientsCmWholesale, alt: "cm wholesale logo" },
  { image: clientsA2zEcomm, alt: "a2z ecomm logo" },
  { image: clientsRecoveryLounge, alt: "recovery lounge logo" },
  { image: clientsLiDanceForce, alt: "li dance force logo" },
  { image: clientsFerranti, alt: "ferranti logo" },
  { image: clientsFluffyPuppy, alt: "fluffy puppy logo" },
  { image: clientsKeturahHamilton, alt: "keturah hamilton logo" },
  { image: clientsDavidsBarbershop, alt: "davids barbershop logo" },
  { image: clientsPartyRentals, alt: "party rentals logo" },
];

// 1 The Reviews banner from the artboard: the promise and the score beside three video reviews and a written
// one, over the logos of businesses we have worked with. The logos stand in a row on a laptop; below 1024px they run
// as a marquee (client request, 19 Dec), so a second set, hidden from screen readers, follows the first.
export function ReviewsHero() {
  // The banner's sky (drawn by .p-dawn::before in reviews/01-design.css) is this page's largest first paint on a
  // phone: ask for it with the HTML instead of after the stylesheet is read (speed audit, 21 Dec: LCP 5.2s).
  preload(bannerSky.src, { as: "image", fetchPriority: "high" });
  return (
    <section className="p-hero rx-hero" aria-labelledby="rx-h1">
      <div className="p-dawn" aria-hidden="true" />
      <div className="zwrap rx-hg">
        <div className="rx-ht">
          <nav className="p-crumb" aria-label="Breadcrumb">
            <Link prefetch={false} href={ROUTES.home}>
              Home
            </Link>
            <i aria-hidden="true" />
            <b aria-current="page">Reviews</b>
          </nav>
          <h1 className="p-h1" id="rx-h1">
            <span className="rx-nw">130+ Five-Star</span> <span className="rx-l1">Reviews.</span>
            <span className="it">Every One Earned.</span>
          </h1>
          <p className="s-lead">
            Since 2020, clients in six countries have reviewed our work on camera and in writing. Here are fourteen of them, word for word, including clients
            who came back for a second website.
          </p>
          <div className="p-acts">
            <Link prefetch={false} className="btn btn-forest" href={ROUTES.contact}>
              Start A Project
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
            <a className="btn btn-white" href="#videos">
              Watch The Videos
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-down" />
                </svg>
              </span>
            </a>
          </div>
          <div className="rx-score">
            <b>5.0</b>
            <div>
              <span className="rx-st" role="img" aria-label="Five stars">
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
              </span>
              <span>130+ five-star reviews from six countries</span>
            </div>
            <span className="rx-flags">
              <Image src={flagsUs} alt="" />
              <Image src={flagsGb} alt="" />
              <Image src={flagsCa} alt="" />
              <Image src={flagsAu} alt="" />
              <Image src={flagsIe} alt="" />
              <Image src={flagsAe} alt="" />
            </span>
          </div>
        </div>
        <div className="rx-hv" aria-label="Video reviews">
          <a className="rx-reel r1" href="https://vimeo.com/1150359567" target="_blank" rel="noopener noreferrer">
            <Image src={videoReviewsV5b} alt="" sizes="(max-width: 640px) 45vw, 240px" />
            <span className="rx-pl" aria-hidden="true">
              <svg>
                <use href="#i-play-f" />
              </svg>
            </span>
            <span className="rx-rn">
              <b>Cindy Placid</b>
              <em>Website Design</em>
            </span>
            <span className="sr-only">Watch Cindy Placid’s video review on Vimeo</span>
          </a>
          <a className="rx-reel r2" href="https://vimeo.com/1150359429" target="_blank" rel="noopener noreferrer">
            <Image src={videoReviewsV3} alt="" sizes="(max-width: 640px) 45vw, 240px" />
            <span className="rx-pl" aria-hidden="true">
              <svg>
                <use href="#i-play-f" />
              </svg>
            </span>
            <span className="rx-rn">
              <b>Victor</b>
              <em>Website Design</em>
            </span>
            <span className="sr-only">Watch Victor’s video review on Vimeo</span>
          </a>
          <a className="rx-reel r3" href="https://vimeo.com/1150359495" target="_blank" rel="noopener noreferrer">
            <Image src={videoReviewsV7} alt="" sizes="(max-width: 640px) 45vw, 240px" />
            <span className="rx-pl" aria-hidden="true">
              <svg>
                <use href="#i-play-f" />
              </svg>
            </span>
            <span className="rx-rn">
              <b>Website Client</b>
              <em>Website Design</em>
            </span>
            <span className="sr-only">Watch Website Client’s video review on Vimeo</span>
          </a>
          <figure className="rx-hq">
            <div>
              <span className="rx-st" role="img" aria-label="Five stars">
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
              </span>
              <span className="s-chip">Website Design</span>
            </div>
            <blockquote>
              “Naxified is a true gem in the world of website design … <span className="it">beyond what you’d expect!</span>”
            </blockquote>
            <figcaption>
              <Image src={reviewersRcsmit09} alt="" sizes="44px" />
              <b>rcsmit09</b>
              <span>Written Review</span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="zwrap rx-logos">
        <p>Trusted By Businesses Like These</p>
        <div className="rx-lg">
          <div className="trk">
            {[0, 1].map((copy) => (
              <div className="rx-ls" key={copy} aria-hidden={copy ? true : undefined}>
                {CLIENTS.map((client) => (
                  <Image key={client.alt} src={client.image} alt={copy ? "" : client.alt} sizes="160px" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
