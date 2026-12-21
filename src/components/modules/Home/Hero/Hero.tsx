import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA3 from "@/assets/home/avatars/a3.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import clientsA2zEcomm from "@/assets/home/clients/a2z-ecomm.webp";
import clientsAv from "@/assets/home/clients/av.webp";
import clientsCmWholesale from "@/assets/home/clients/cm-wholesale.webp";
import clientsCrest from "@/assets/home/clients/crest.webp";
import clientsDavidsBarbershop from "@/assets/home/clients/davids-barbershop.webp";
import clientsFerranti from "@/assets/home/clients/ferranti.webp";
import clientsFluffyPuppy from "@/assets/home/clients/fluffy-puppy.webp";
import clientsKeturahHamilton from "@/assets/home/clients/keturah-hamilton.webp";
import clientsLaupSocial from "@/assets/home/clients/laup-social.webp";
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
import heroSkyMeadow from "@/assets/home/hero/sky-meadow.webp";
import { SITE } from "@/content/site";

// 1 Hero: light landscape, centred headline, trust strip
export function Hero() {
  return (
    <section className="g-hero n-hero n-h5s">
      <div className="bg" aria-hidden="true">
        <Image preload sizes="100vw" src={heroSkyMeadow} alt="" />
        <div className="n-sky">
          <div>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="wash" />
        <div className="halo" />
        <div className="grainy" />
        <div className="fade" />
      </div>
      <SiteHeader />
      <div className="in n-hi n-h5">
        <div className="n-bdg">
          <span className="fl" role="img" aria-label="Flags of the USA, UK, Canada, Australia, Ireland and UAE">
            <Image src={flagsUs} alt="" />
            <Image src={flagsGb} alt="" />
            <Image src={flagsCa} alt="" />
            <Image src={flagsAu} alt="" />
            <Image src={flagsIe} alt="" />
            <Image src={flagsAe} alt="" />
          </span>
          <span className="tx">
            Trusted By Clients In The <b>US, UK, Canada</b> &amp; Beyond
          </span>
        </div>
        <h1>
          <span className="n-l1">We Design,</span> Develop And
          <br />
          <span className="n-ac">Automate Your Growth.</span>
        </h1>
        <p className="g-lead">
          We help startups and growing businesses stand out and win more customers online, with branding, web design, development, SEO and AI automation.
        </p>
        <div className="acts">
          <Link prefetch={false} className="btn btn-forest" href={ROUTES.contact}>
            Start A Project
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </Link>
          <Link prefetch={false} className="btn btn-white" href={ROUTES.projects}>
            See Our Work
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="n-pf">
          <Link prefetch={false} className="n-rv" href={ROUTES.reviews}>
            <span className="n-avs" aria-hidden="true">
              <Image sizes="48px" src={avatarsA1} alt="" />
              <Image sizes="48px" src={avatarsA4} alt="" />
              <Image sizes="48px" src={avatarsA5} alt="" />
              <Image sizes="48px" src={avatarsA2} alt="" />
              <Image sizes="48px" src={avatarsA3} alt="" />
            </span>
            <span className="tx">
              <span className="t1">
                <span className="n-stars" role="img" aria-label="Five stars">
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
              </span>
              <span className="t2">
                <b>130+</b> Five-Star Reviews
              </span>
            </span>
          </Link>{" "}
          <span className="sep" aria-hidden="true" />
          <div className="n-pl" aria-label="Find Naxified on">
            <a className="n-plt be" href="#" target="_blank" rel="noopener" aria-label="Naxified on Behance">
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
              <span className="c">
                <svg className="pg">
                  <use href="#si-behance" />
                </svg>
                <span className="nm">Behance</span>
              </span>
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
            </a>{" "}
            <a className="n-plt dr" href={SITE.social.dribbble} target="_blank" rel="noopener" aria-label="Naxified on Dribbble">
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
              <span className="c">
                <svg className="pg">
                  <use href="#si-dribbble" />
                </svg>
                <span className="nm">Dribbble</span>
              </span>
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
            </a>{" "}
            <a className="n-plt cl" href="#" target="_blank" rel="noopener" aria-label="Naxified on Clutch">
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
              <span className="c">
                <span className="cw" aria-hidden="true">
                  Clut
                  <span className="c2">
                    c<i />
                  </span>
                  h
                </span>
                <span className="st" aria-hidden="true">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" />
                  </svg>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" />
                  </svg>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" />
                  </svg>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" />
                  </svg>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <svg className="lr" viewBox="0 0 16 40" aria-hidden="true">
                <path d="M12.5 37Q0.5 25 7.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(9.89 33.97) rotate(-162.2) translate(3.7 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(7.01 28.86) rotate(-148.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(7.01 28.86) rotate(-82.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.36 23.06) rotate(-135.6) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.36 23.06) rotate(-69.6) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(4.94 16.59) rotate(-124.4) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(4.94 16.59) rotate(-58.4) translate(2.9 0)" />
                <ellipse rx="4.1" ry="1.55" fill="currentColor" transform="translate(5.75 9.43) rotate(-115.2) translate(3.7 0)" />
                <ellipse rx="2.9" ry="1.2" fill="currentColor" transform="translate(5.75 9.43) rotate(-49.2) translate(2.9 0)" />
                <ellipse rx="3.4" ry="1.4" fill="currentColor" transform="translate(7.5 2.5) rotate(-62) translate(2.4 0)" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="g-trust">
        <p className="lb">Trusted By Businesses Like These</p>
        <div className="g-marq" role="region" aria-label="Client logos">
          <div className="trk">
            <div className="set">
              <Image sizes="50px" src={clientsFluffyPuppy} alt="Fluffy Puppy Mobile Salon" style={{ height: "50px" }} />
              <Image sizes="107px" src={clientsFerranti} alt="Ferranti Empowerment" style={{ height: "36px" }} />
              <Image sizes="46px" src={clientsDavidsBarbershop} alt="Davids Barbershop" style={{ height: "42px" }} />
              <Image sizes="48px" src={clientsLiDanceForce} alt="Long Island Dance Force" style={{ height: "48px" }} />
              <Image sizes="127px" src={clientsRamidara} alt="Ramidara Healthcare Staffing" style={{ height: "32px" }} />
              <Image sizes="43px" src={clientsPartyRentals} alt="Party Rentals" style={{ height: "42px" }} />
              <Image sizes="92px" src={clientsCmWholesale} alt="CM Wholesale" style={{ height: "40px" }} />
              <Image sizes="50px" src={clientsKeturahHamilton} alt="Keturah Hamilton Foundation" style={{ height: "50px" }} />
              <Image sizes="157px" src={clientsA2zEcomm} alt="A2Z Ecomm Group" style={{ height: "24px" }} />
              <Image sizes="38px" src={clientsAv} alt="AV" style={{ height: "26px" }} />
              <Image sizes="109px" src={clientsRecoveryLounge} alt="The Recovery Lounge" style={{ height: "32px" }} />
              <Image sizes="48px" src={clientsLaupSocial} alt="Laup Social" style={{ height: "30px" }} />
              <Image sizes="50px" src={clientsCrest} alt="Client crest logo" style={{ height: "30px" }} />
            </div>
            <div className="set" aria-hidden="true">
              <Image sizes="50px" src={clientsFluffyPuppy} alt="" style={{ height: "50px" }} />
              <Image sizes="107px" src={clientsFerranti} alt="" style={{ height: "36px" }} />
              <Image sizes="46px" src={clientsDavidsBarbershop} alt="" style={{ height: "42px" }} />
              <Image sizes="48px" src={clientsLiDanceForce} alt="" style={{ height: "48px" }} />
              <Image sizes="127px" src={clientsRamidara} alt="" style={{ height: "32px" }} />
              <Image sizes="43px" src={clientsPartyRentals} alt="" style={{ height: "42px" }} />
              <Image sizes="92px" src={clientsCmWholesale} alt="" style={{ height: "40px" }} />
              <Image sizes="50px" src={clientsKeturahHamilton} alt="" style={{ height: "50px" }} />
              <Image sizes="157px" src={clientsA2zEcomm} alt="" style={{ height: "24px" }} />
              <Image sizes="38px" src={clientsAv} alt="" style={{ height: "26px" }} />
              <Image sizes="109px" src={clientsRecoveryLounge} alt="" style={{ height: "32px" }} />
              <Image sizes="48px" src={clientsLaupSocial} alt="" style={{ height: "30px" }} />
              <Image sizes="50px" src={clientsCrest} alt="" style={{ height: "30px" }} />
            </div>
            <div className="set" aria-hidden="true">
              <Image sizes="50px" src={clientsFluffyPuppy} alt="" style={{ height: "50px" }} />
              <Image sizes="107px" src={clientsFerranti} alt="" style={{ height: "36px" }} />
              <Image sizes="46px" src={clientsDavidsBarbershop} alt="" style={{ height: "42px" }} />
              <Image sizes="48px" src={clientsLiDanceForce} alt="" style={{ height: "48px" }} />
              <Image sizes="127px" src={clientsRamidara} alt="" style={{ height: "32px" }} />
              <Image sizes="43px" src={clientsPartyRentals} alt="" style={{ height: "42px" }} />
              <Image sizes="92px" src={clientsCmWholesale} alt="" style={{ height: "40px" }} />
              <Image sizes="50px" src={clientsKeturahHamilton} alt="" style={{ height: "50px" }} />
              <Image sizes="157px" src={clientsA2zEcomm} alt="" style={{ height: "24px" }} />
              <Image sizes="38px" src={clientsAv} alt="" style={{ height: "26px" }} />
              <Image sizes="109px" src={clientsRecoveryLounge} alt="" style={{ height: "32px" }} />
              <Image sizes="48px" src={clientsLaupSocial} alt="" style={{ height: "30px" }} />
              <Image sizes="50px" src={clientsCrest} alt="" style={{ height: "30px" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
