import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { CellLight } from "@/components/modules/Service/CellLight/CellLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersKorstone from "@/assets/home/reviewers/korstone.webp";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import svcKdTote from "@/assets/services/pages/kd-tote.webp";
import svcSceneAgg from "@/assets/services/pages/scene-agg.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";

// The "BrandIdentity" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the toggles carry data-t* attributes that ServiceToggles drives).
export function BrandIdentitySections() {
  return (
    <>
      <div>
        <section className="n-sh n-shx" aria-labelledby="h1">
          <HeroLight />
          <div className="n-w">
            <nav className="n-crumb" aria-label="Breadcrumb">
              <Link href={ROUTES.home}>Home</Link>
              <i aria-hidden="true" />
              <Link href={ROUTES.services}>Services</Link>
              <i aria-hidden="true" />
              <b aria-current="page">Brand Identity</b>
            </nav>
            <span className="s-tag">
              <i />
              Logo, Color, Type &amp; Voice
            </span>
            <h1 className="n-h1" id="h1">
              Brand Identity Design
              <br />
              <span className="n-mu">Built To Be Remembered.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We design the logo, colors, type and voice that make your business look like it has been doing this for years, then turn them into rules anyone
                can follow.
              </p>
              <div className="rt">
                <div className="n-acts">
                  <Link className="btn btn-forest" href={ROUTES.contact}>
                    Start A Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                  <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                    Book A Free Call
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-calendar-check" />
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="n-trust">
                  <span className="n-avs" aria-hidden="true">
                    <Image src={avatarsA1} sizes="48px" alt="" />
                    <Image src={avatarsA4} sizes="48px" alt="" />
                    <Image src={avatarsA5} sizes="48px" alt="" />
                    <Image src={avatarsA2} sizes="48px" alt="" />
                  </span>
                  <span>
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
                    <br />
                    <b>130+ five-star reviews</b> from clients in 6 countries
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Signs you need a brand identity">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Signs You Need One
                </span>
                <h2 className="n-h2">
                  Is Your Brand
                  <br />
                  <span className="n-mu">Costing You Clients?</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Most businesses come to us when one of these starts to hurt. If two or more sound familiar, a new logo alone will not fix it.
                </p>
              </div>
            </div>
            <CellLight className="k3-sg">
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-layers" />
                  </svg>
                </span>
                <b>A Logo, But No System</b>
                <p>Colors, fonts and layouts change every time someone new makes something.</p>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-gauge" />
                  </svg>
                </span>
                <b>You Look Smaller Than You Are</b>
                <p>Competitors with less experience look more established than you online.</p>
              </li>
              <li className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-scan-search" />
                  </svg>
                </span>
                <b>Buyers Compare You On Price</b>
                <p>Nothing about your look sets you apart, so price is all that is left.</p>
              </li>
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-layout-template" />
                  </svg>
                </span>
                <b>Every Piece Looks Different</b>
                <p>Your website, social posts and flyers look like three different companies.</p>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-smartphone" />
                  </svg>
                </span>
                <b>The Logo Breaks When Small</b>
                <p>It turns to a blur as a profile photo, a browser tab or an app icon.</p>
              </li>
              <li className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <span className="n-ic dk" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-rocket" />
                  </svg>
                </span>
                <b>Something New Is Coming</b>
                <p>A launch, a new location or a new website is close, and the brand is not ready.</p>
              </li>
            </CellLight>
          </div>
        </section>
        <section className="n-sec mi" aria-label="What we design">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  What We Design
                </span>
                <h2 className="n-h2">
                  Everything Your Brand
                  <br />
                  <span className="n-mu">Needs To Work.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  A brand identity is a system, not a single logo. Here is every part we design, each shown with Kordal Coffee Roasters, a sample brand we
                  created to show the work.
                </p>
              </div>
            </div>
            <ul className="k3-dv">
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="vz cr">
                  <p className="sx">
                    Kordal helps <span className="ck">home brewers</span> enjoy <span className="ck">café-quality coffee</span> at home.
                  </p>
                </div>
                <span className="nn">01</span>
                <b>Brand Strategy</b>
                <p>Your audience, competitors and what makes you different, written as one positioning sentence.</p>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="vz tr">
                  <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                    <g transform="translate(129.15 -191.16) scale(0.78)">
                      <path fill="#F7F1E6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                      <path
                        fill="#2B1810"
                        fillRule="evenodd"
                        d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                      />
                    </g>
                    <path
                      fill="#F7F1E6"
                      d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                    />
                    <path
                      fill="#F7F1E6"
                      fillRule="evenodd"
                      d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                    />
                    <path
                      transform="translate(87.07 31)"
                      fill="#F7F1E6"
                      d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                    />
                  </svg>
                </div>
                <span className="nn">02</span>
                <b>Logo Suite</b>
                <p>Primary, stacked, symbol and one-color versions, tested from a sign to a browser tab.</p>
              </li>
              <li className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="vz wt">
                  <div className="sw">
                    <span style={{ background: "#2B1810" }}>
                      <i>Roast</i>
                    </span>
                    <span style={{ background: "#B4572E" }}>
                      <i>Terracotta</i>
                    </span>
                    <span style={{ background: "#C9A47A" }}>
                      <i>Kraft</i>
                    </span>
                    <span style={{ background: "#EADFCB" }}>
                      <i>Oat</i>
                    </span>
                    <span style={{ background: "#F7F1E6" }}>
                      <i>Cream</i>
                    </span>
                  </div>
                </div>
                <span className="nn">03</span>
                <b>Color System</b>
                <p>A palette where every color has a job, with contrast-checked pairings.</p>
              </li>
              <li className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="vz ot">
                  <div className="ty">
                    <svg viewBox="2.9 -140 253.5 142.5" aria-hidden="true">
                      <path
                        fill="#2B1810"
                        d="M34.10-46.50L34.80-56.90L93.90-56.90L94.40-46.50L34.10-46.50ZM46.50-4.60L46.50-4.60Q46.50-2.50 45.05-1.25Q43.60 0 40.40 0L40.40 0L9 0Q5.90 0 4.40-1.25Q2.90-2.50 2.90-4.60L2.90-4.60Q2.90-6.10 3.75-7.15Q4.60-8.20 6.80-9.30L6.80-9.30L10.10-10.60Q13.10-12.10 14.75-14.50Q16.40-16.90 18.30-23L18.30-23L50.30-120.80Q51.60-125.20 51-127.15Q50.40-129.10 46.90-130.30L46.90-130.30Q44.10-131.20 43-132.45Q41.90-133.70 41.90-135.50L41.90-135.50Q41.90-137.60 43.40-138.80Q44.90-140 48.10-140L48.10-140L96.90-140Q100.10-140 101.60-138.80Q103.10-137.60 103.10-135.50L103.10-135.50Q103.10-133.60 101.95-132.40Q100.80-131.20 98.30-130.40L98.30-130.40Q95.60-129.60 95.10-128.10Q94.60-126.60 95.70-123.20L95.70-123.20L129.70-20.70Q131.30-15.70 133.10-13.35Q134.90-11 138.20-10L138.20-10Q141.10-8.90 142.10-7.70Q143.10-6.50 143.10-4.60L143.10-4.60Q143.10-2.50 141.60-1.25Q140.10 0 136.90 0L136.90 0L92.80 0Q89.70 0 88.20-1.25Q86.70-2.50 86.70-4.60L86.70-4.60Q86.70-6.40 87.75-7.50Q88.80-8.60 91-9.30L91-9.30L96.70-10.50Q99.30-11.30 99.20-13.10Q99.10-14.90 97.90-18.80L97.90-18.80L62.50-128L65.80-130L31.50-24.60Q30.20-20.50 30.20-17.85Q30.20-15.20 31.85-13.55Q33.50-11.90 36.90-10.50L36.90-10.50L42.30-9.20Q44.30-8.40 45.40-7.40Q46.50-6.40 46.50-4.60ZM215.80-12.70L215.80-12.70L215.80-14.80L213.90-15.20L213.90-74.90Q213.90-81.90 210.35-85.75Q206.80-89.60 200.30-89.60L200.30-89.60Q194.40-89.60 191.20-87.10Q188-84.60 188-80.90L188-80.90L188-72.10Q188-66.10 184-62.85Q180-59.60 172.70-59.60L172.70-59.60Q166.50-59.60 163.30-62.55Q160.10-65.50 160.10-70.60L160.10-70.60Q160.10-76.90 165.30-82.95Q170.50-89 180.60-92.95Q190.70-96.90 205.50-96.90L205.50-96.90Q223.90-96.90 232.85-89.45Q241.80-82 241.80-69.30L241.80-69.30L241.80-17.30Q241.80-14.50 242.95-13.10Q244.10-11.70 246.20-11.70L246.20-11.70Q248.40-11.70 249.50-12.75Q250.60-13.80 251.40-14.90L251.40-14.90Q251.90-15.60 252.50-16.05Q253.10-16.50 254-16.50L254-16.50Q255.20-16.50 255.80-15.60Q256.40-14.70 256.40-13.20L256.40-13.20Q256.40-9.80 254.05-6.20Q251.70-2.60 247.05-0.05Q242.40 2.50 235.40 2.50L235.40 2.50Q226.50 2.50 221.15-1.55Q215.80-5.60 215.80-12.70ZM155.90-20.90L155.90-20.90Q155.90-33.40 167.05-41.10Q178.20-48.80 198.20-48.80L198.20-48.80Q204.70-48.80 209.95-47.70Q215.20-46.60 219-44.70L219-44.70L216.80-38.30Q213.40-39.90 209.85-40.80Q206.30-41.70 202.20-41.70L202.20-41.70Q193.90-41.70 189.25-37.45Q184.60-33.20 184.60-25.70L184.60-25.70Q184.60-18.20 188.55-14.20Q192.50-10.20 198.80-10.20L198.80-10.20Q204.20-10.20 209.15-12.65Q214.10-15.10 217.50-19.50L217.50-19.50L219.70-13.80Q214.20-6 204.95-1.75Q195.70 2.50 185.30 2.50L185.30 2.50Q172.20 2.50 164.05-4Q155.90-10.50 155.90-20.90Z"
                      />
                    </svg>
                    <svg viewBox="5.6 -140 225.4 142.4" aria-hidden="true">
                      <path
                        fill="#B4572E"
                        d="M26.60 0L5.60 0L57-140L78.80-140L130.20 0L108.80 0L67.80-116L67.80-116L26.60 0ZM105.80-34.60L28.80-34.60L34.40-50.60L100.20-50.60L105.80-34.60ZM178.60 2.40L178.60 2.40Q166.20 2.40 158-1.80Q149.80-6 145.80-13.10Q141.80-20.20 141.80-28.40L141.80-28.40Q141.80-38.40 147-45.50Q152.20-52.60 161.80-56.40Q171.40-60.20 184.80-60.20L184.80-60.20L211-60.20Q211-69 208.40-74.80Q205.80-80.60 200.70-83.50Q195.60-86.40 187.80-86.40L187.80-86.40Q178.80-86.40 172.40-82.10Q166-77.80 164.40-69.40L164.40-69.40L144.40-69.40Q145.60-80 151.70-87.50Q157.80-95 167.40-99.10Q177-103.20 187.80-103.20L187.80-103.20Q202-103.20 211.60-98.20Q221.20-93.20 226.10-84.10Q231-75 231-62.40L231-62.40L231 0L213.60 0L212-17L212-17Q209.80-13 206.80-9.40Q203.80-5.80 199.70-3.20Q195.60-0.60 190.30 0.90Q185 2.40 178.60 2.40ZM182.40-13.80L182.40-13.80Q188.80-13.80 194-16.40Q199.20-19 202.90-23.50Q206.60-28 208.50-33.70Q210.40-39.40 210.60-45.40L210.60-45.40L210.60-46L186.80-46Q178.20-46 172.90-43.90Q167.60-41.80 165.20-38.20Q162.80-34.60 162.80-29.80L162.80-29.80Q162.80-24.80 165.10-21.30Q167.40-17.80 171.80-15.80Q176.20-13.80 182.40-13.80Z"
                      />
                    </svg>
                  </div>
                </div>
                <span className="nn">04</span>
                <b>Typography</b>
                <p>A licensed type pairing with a clear scale for headings and text.</p>
              </li>
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="vz rs">
                  <div className="vo">
                    <b>Warm. Plain. Unhurried.</b>
                    <span className="y">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Good beans, no fuss.
                    </span>
                    <span className="n">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                      Revolutionizing your mornings.
                    </span>
                  </div>
                </div>
                <span className="nn">05</span>
                <b>Brand Voice</b>
                <p>How you sound, with words to use and words to avoid.</p>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="vz kf">
                  <div className="pt">
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <span className="nn">06</span>
                <b>Graphic Elements</b>
                <p>Patterns and shapes that make you recognizable without the logo.</p>
              </li>
              <li className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="vz cr">
                  <div className="gd">
                    <span className="l">
                      <i>2.1</i>Construction
                    </span>
                    <span className="r">
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#C9A47A"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <span className="nn">07</span>
                <b>Brand Guidelines</b>
                <p>A guide that printers, designers and developers can follow without asking.</p>
              </li>
              <li className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="vz ph">
                  <Image src={svcKdCards} sizes="(max-width: 1023px) 100vw, 720px" alt="Kordal business cards, sample brand" />
                </div>
                <span className="nn">08</span>
                <b>Launch Files</b>
                <p>Social kit, business cards and email signature, ready on day one.</p>
              </li>
            </ul>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Brand guidelines">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Brand Guidelines
                </span>
                <h2 className="n-h2">
                  Rules Anyone
                  <br />
                  <span className="n-mu">Can Follow.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Kordal&apos;s guidelines show exactly how the identity works, so a printer, a barista making a menu or a new hire gets it right without
                  asking. Here are four pages from the book.
                </p>
              </div>
            </div>
            <div className="k3-gd n-r">
              <div className="tb">
                <div className="on" data-tc="bk:0">
                  <button type="button" data-tt="bk:0" aria-pressed="true" data-te="bk:0">
                    <span className="nn">2.1</span>
                    <span>
                      <b>Construction</b>
                      <small>Grid and angles</small>
                    </span>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
                <div className="" data-tc="bk:1">
                  <button type="button" data-tt="bk:1" aria-pressed="false" data-te="bk:1">
                    <span className="nn">2.2</span>
                    <span>
                      <b>Clear Space</b>
                      <small>Room to breathe</small>
                    </span>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
                <div className="" data-tc="bk:2">
                  <button type="button" data-tt="bk:2" aria-pressed="false" data-te="bk:2">
                    <span className="nn">2.3</span>
                    <span>
                      <b>Minimum Size</b>
                      <small>From sign to tab</small>
                    </span>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
                <div className="" data-tc="bk:3">
                  <button type="button" data-tt="bk:3" aria-pressed="false" data-te="bk:3">
                    <span className="nn">2.4</span>
                    <span>
                      <b>Logo Misuse</b>
                      <small>Six things to avoid</small>
                    </span>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="bk">
                <div className="sv-if" data-to="bk:0">
                  <div className="sp">
                    <div className="lp">
                      <div className="hh">
                        <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                          <path fill="#F7F1E6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                          <path
                            fill="#B4572E"
                            fillRule="evenodd"
                            d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                          />
                        </svg>
                        <span>Brand Guidelines</span>
                      </div>
                      <span className="no">2.1</span>
                      <b>Construction</b>
                      <p>
                        The symbol is a square under a half circle, with one bean set on a 24 degree tilt. Drawn on this grid, anyone can rebuild it exactly.
                      </p>
                      <span className="ft">
                        Kordal Coffee Roasters<i>12</i>
                      </span>
                    </div>
                    <div className="rp">
                      <div className="vz cz">
                        <svg className="cx" viewBox="-46 -26 192 176" aria-hidden="true">
                          <g className="gd">
                            <line x1="0" y1="-26" x2="0" y2="150" />
                            <line x1="100" y1="-26" x2="100" y2="150" />
                            <line x1="50" y1="-26" x2="50" y2="150" />
                            <line x1="-46" y1="0" x2="146" y2="0" />
                            <line x1="-46" y1="50" x2="146" y2="50" />
                            <line x1="-46" y1="122" x2="146" y2="122" />
                          </g>
                          <g className="gc">
                            <circle cx="50" cy="50" r="50" />
                            <ellipse cx="50" cy="74" rx="15.64" ry="23" transform="rotate(-24 50 74)" />
                          </g>
                          <path className="fa" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                          <path
                            className="fb"
                            fillRule="evenodd"
                            d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                          />
                          <line className="axl" x1="76.03" y1="132.47" x2="33.73" y2="37.46" />
                          <path className="ag" d="M50 128 A54 54 0 0 0 71.96 123.33" />
                          <text x="57" y="140">
                            24°
                          </text>
                          <g className="dm">
                            <line x1="0" y1="-14" x2="100" y2="-14" />
                            <line x1="0" y1="-18" x2="0" y2="-10" />
                            <line x1="100" y1="-18" x2="100" y2="-10" />
                            <text x="50" y="-18" textAnchor="middle">
                              w
                            </text>
                            <line x1="114" y1="0" x2="114" y2="50" />
                            <line x1="110" y1="0" x2="118" y2="0" />
                            <line x1="110" y1="50" x2="118" y2="50" />
                            <text x="121" y="28">
                              ½ w
                            </text>
                          </g>
                          <circle className="vx" cx="0" cy="50" r="1.8" />
                          <circle className="vx" cx="100" cy="50" r="1.8" />
                          <circle className="vx" cx="50" cy="0" r="1.8" />
                          <circle className="vx" cx="0" cy="122" r="1.8" />
                          <circle className="vx" cx="100" cy="122" r="1.8" />
                        </svg>
                      </div>
                      <span className="ft">
                        Section 2 / The Logo<i>13</i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="sv-if" data-to="bk:1" data-off="">
                  <div className="sp">
                    <div className="lp">
                      <div className="hh">
                        <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                          <path fill="#F7F1E6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                          <path
                            fill="#B4572E"
                            fillRule="evenodd"
                            d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                          />
                        </svg>
                        <span>Brand Guidelines</span>
                      </div>
                      <span className="no">2.2</span>
                      <b>Clear Space</b>
                      <p>Keep a margin around the logo equal to x, the height of the bean. Nothing enters this space: no text, no edges, no other logos.</p>
                      <span className="ft">
                        Kordal Coffee Roasters<i>14</i>
                      </span>
                    </div>
                    <div className="rp">
                      <div className="vz cs">
                        <div className="zn">
                          <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                            <g transform="translate(129.15 -191.16) scale(0.78)">
                              <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                              <path
                                fill="#B4572E"
                                fillRule="evenodd"
                                d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                              />
                            </g>
                            <path
                              fill="#2B1810"
                              d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                            />
                            <path
                              fill="#2B1810"
                              fillRule="evenodd"
                              d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                            />
                            <path
                              transform="translate(87.07 31)"
                              fill="#2B1810"
                              d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                            />
                          </svg>
                          <i className="x t">x</i>
                          <i className="x r">x</i>
                          <i className="x b">x</i>
                          <i className="x l">x</i>
                        </div>
                      </div>
                      <span className="ft">
                        Section 2 / The Logo<i>15</i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="sv-if" data-to="bk:2" data-off="">
                  <div className="sp">
                    <div className="lp">
                      <div className="hh">
                        <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                          <path fill="#F7F1E6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                          <path
                            fill="#B4572E"
                            fillRule="evenodd"
                            d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                          />
                        </svg>
                        <span>Brand Guidelines</span>
                      </div>
                      <span className="no">2.3</span>
                      <b>Minimum Size</b>
                      <p>The full logo is never used below 80 px wide on screen. Below that, the symbol works on its own, down to a 16 px browser tab.</p>
                      <span className="ft">
                        Kordal Coffee Roasters<i>16</i>
                      </span>
                    </div>
                    <div className="rp">
                      <div className="vz sz">
                        <ul>
                          <li>
                            <span className="lb">
                              <b>220 px</b>Print and signs
                            </span>
                            <span className="ln" />
                            <span className="lg" style={{ width: "220px" }}>
                              <svg className="kl" viewBox="-4 -74 344.3 110" aria-hidden="true">
                                <path
                                  fill="#2B1810"
                                  d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                                />
                                <path
                                  fill="#2B1810"
                                  fillRule="evenodd"
                                  d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                                />
                                <path
                                  transform="translate(87.07 31)"
                                  fill="#2B1810"
                                  d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                                />
                              </svg>
                            </span>
                          </li>
                          <li>
                            <span className="lb">
                              <b>140 px</b>Website header
                            </span>
                            <span className="ln" />
                            <span className="lg" style={{ width: "140px" }}>
                              <svg className="kl" viewBox="-4 -74 344.3 110" aria-hidden="true">
                                <path
                                  fill="#2B1810"
                                  d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                                />
                                <path
                                  fill="#2B1810"
                                  fillRule="evenodd"
                                  d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                                />
                                <path
                                  transform="translate(87.07 31)"
                                  fill="#2B1810"
                                  d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                                />
                              </svg>
                            </span>
                          </li>
                          <li>
                            <span className="lb">
                              <b>80 px</b>Minimum
                            </span>
                            <span className="ln" />
                            <span className="lg" style={{ width: "80px" }}>
                              <svg className="kl" viewBox="-4 -74 344.3 110" aria-hidden="true">
                                <path
                                  fill="#2B1810"
                                  d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                                />
                                <path
                                  fill="#2B1810"
                                  fillRule="evenodd"
                                  d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                                />
                                <path
                                  transform="translate(87.07 31)"
                                  fill="#2B1810"
                                  d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                                />
                              </svg>
                            </span>
                          </li>
                        </ul>
                        <div className="sy">
                          <figure>
                            <span style={{ width: "48px" }}>
                              <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </svg>
                            </span>
                            <figcaption>
                              <b>48 px</b>App icon
                            </figcaption>
                          </figure>
                          <figure>
                            <span style={{ width: "32px" }}>
                              <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </svg>
                            </span>
                            <figcaption>
                              <b>32 px</b>Social
                            </figcaption>
                          </figure>
                          <figure>
                            <span style={{ width: "16px" }}>
                              <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </svg>
                            </span>
                            <figcaption>
                              <b>16 px</b>Browser tab
                            </figcaption>
                          </figure>
                        </div>
                      </div>
                      <span className="ft">
                        Section 2 / The Logo<i>17</i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="sv-if" data-to="bk:3" data-off="">
                  <div className="sp">
                    <div className="lp">
                      <div className="hh">
                        <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                          <path fill="#F7F1E6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                          <path
                            fill="#B4572E"
                            fillRule="evenodd"
                            d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                          />
                        </svg>
                        <span>Brand Guidelines</span>
                      </div>
                      <span className="no">2.4</span>
                      <b>Logo Misuse</b>
                      <p>The logo is always used as supplied. Here are the six mistakes the guide rules out, so nobody has to guess.</p>
                      <span className="ft">
                        Kordal Coffee Roasters<i>18</i>
                      </span>
                    </div>
                    <div className="rp">
                      <div className="vz mu">
                        <figure className="st">
                          <span className="tl">
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="#2B1810"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="#2B1810"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="#2B1810"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            Stretched
                          </figcaption>
                        </figure>
                        <figure className="rc">
                          <span className="tl">
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="#5E3F8F" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#2E9C8A"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="#5E3F8F"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="#5E3F8F"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="#5E3F8F"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            Recolored
                          </figcaption>
                        </figure>
                        <figure className="rt">
                          <span className="tl">
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="#2B1810"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="#2B1810"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="#2B1810"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            Rotated
                          </figcaption>
                        </figure>
                        <figure className="ol">
                          <span className="tl">
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="none" stroke="#2B1810" strokeWidth="1.6" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="none"
                                  stroke="#2B1810"
                                  strokeWidth="1.6"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="none"
                                stroke="#2B1810"
                                strokeWidth="1.6"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="none"
                                stroke="#2B1810"
                                strokeWidth="1.6"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="none"
                                stroke="#2B1810"
                                strokeWidth="1.6"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            Outlined
                          </figcaption>
                        </figure>
                        <figure className="sh">
                          <span className="tl">
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="#2B1810"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="#2B1810"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="#2B1810"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            Shadow added
                          </figcaption>
                        </figure>
                        <figure className="ph">
                          <span className="tl" style={{ background: "url(hp/kd/kd-cards.jpg) 0 0/900px auto" }}>
                            <svg className="ks" viewBox="-4 -195.16 344.3 231.16" aria-hidden="true">
                              <g transform="translate(129.15 -191.16) scale(0.78)">
                                <path fill="#EADFCB" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                                <path
                                  fill="#B4572E"
                                  fillRule="evenodd"
                                  d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                                />
                              </g>
                              <path
                                fill="#EADFCB"
                                d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                              />
                              <path
                                fill="#EADFCB"
                                fillRule="evenodd"
                                d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                              />
                              <path
                                transform="translate(87.07 31)"
                                fill="#EADFCB"
                                d="M4.58 0.14L4.58 0.14Q3.34 0.14 2.43-0.40Q1.52-0.95 1.04-1.93Q0.55-2.90 0.55-4.19L0.55-4.19Q0.55-5.48 1.04-6.46Q1.52-7.44 2.43-7.99Q3.34-8.54 4.58-8.54L4.58-8.54Q6.08-8.54 7.03-7.81Q7.98-7.07 8.23-5.72L8.23-5.72L6.65-5.72Q6.48-6.43 5.96-6.84Q5.45-7.25 4.57-7.25L4.57-7.25Q3.78-7.25 3.21-6.88Q2.64-6.52 2.33-5.83Q2.03-5.14 2.03-4.19L2.03-4.19Q2.03-3.24 2.33-2.56Q2.64-1.88 3.21-1.52Q3.78-1.15 4.57-1.15L4.57-1.15Q5.45-1.15 5.96-1.53Q6.48-1.91 6.65-2.58L6.65-2.58L8.23-2.58Q7.99-1.31 7.04-0.58Q6.08 0.14 4.58 0.14ZM17.30 0.14L17.30 0.14Q16.09 0.14 15.16-0.40Q14.23-0.95 13.70-1.93Q13.18-2.90 13.18-4.20L13.18-4.20Q13.18-5.48 13.70-6.46Q14.23-7.44 15.16-7.99Q16.09-8.54 17.30-8.54L17.30-8.54Q18.54-8.54 19.48-7.99Q20.41-7.44 20.93-6.46Q21.44-5.48 21.44-4.20L21.44-4.20Q21.44-2.90 20.93-1.93Q20.41-0.95 19.48-0.40Q18.54 0.14 17.30 0.14ZM17.32-1.15L17.32-1.15Q18.12-1.15 18.72-1.52Q19.32-1.88 19.64-2.57Q19.97-3.25 19.97-4.20L19.97-4.20Q19.97-5.15 19.64-5.83Q19.32-6.52 18.72-6.88Q18.12-7.25 17.32-7.25L17.32-7.25Q16.51-7.25 15.91-6.88Q15.31-6.52 14.98-5.83Q14.65-5.15 14.65-4.20L14.65-4.20Q14.65-3.25 14.98-2.57Q15.31-1.88 15.91-1.52Q16.51-1.15 17.32-1.15ZM28.13 0L26.69 0L26.69-8.40L32.05-8.40L32.05-7.24L28.13-7.24L28.13-4.78L31.33-4.78L31.33-3.64L28.13-3.64L28.13 0ZM38.57 0L37.13 0L37.13-8.40L42.49-8.40L42.49-7.24L38.57-7.24L38.57-4.78L41.77-4.78L41.77-3.64L38.57-3.64L38.57 0ZM52.99 0L47.57 0L47.57-8.40L52.99-8.40L52.99-7.24L49.01-7.24L49.01-4.82L52.63-4.82L52.63-3.68L49.01-3.68L49.01-1.16L52.99-1.16L52.99 0ZM63.77 0L58.34 0L58.34-8.40L63.77-8.40L63.77-7.24L59.78-7.24L59.78-4.82L63.41-4.82L63.41-3.68L59.78-3.68L59.78-1.16L63.77-1.16L63.77 0ZM77.33 0L75.89 0L75.89-8.40L78.90-8.40Q79.90-8.40 80.55-8.06Q81.20-7.72 81.52-7.15Q81.84-6.58 81.84-5.86L81.84-5.86Q81.84-5.18 81.53-4.61Q81.22-4.03 80.56-3.68Q79.90-3.34 78.86-3.34L78.86-3.34L77.33-3.34L77.33 0ZM81.91 0L80.27 0L78.50-3.71L80.06-3.71L81.91 0ZM77.33-7.20L77.33-4.40L78.80-4.40Q79.61-4.40 79.99-4.79Q80.36-5.18 80.36-5.82L80.36-5.82Q80.36-6.44 79.99-6.82Q79.62-7.20 78.80-7.20L78.80-7.20L77.33-7.20ZM91.00 0.14L91.00 0.14Q89.78 0.14 88.85-0.40Q87.92-0.95 87.40-1.93Q86.87-2.90 86.87-4.20L86.87-4.20Q86.87-5.48 87.40-6.46Q87.92-7.44 88.85-7.99Q89.78-8.54 91.00-8.54L91.00-8.54Q92.23-8.54 93.17-7.99Q94.10-7.44 94.62-6.46Q95.14-5.48 95.14-4.20L95.14-4.20Q95.14-2.90 94.62-1.93Q94.10-0.95 93.17-0.40Q92.23 0.14 91.00 0.14ZM91.01-1.15L91.01-1.15Q91.81-1.15 92.41-1.52Q93.01-1.88 93.34-2.57Q93.66-3.25 93.66-4.20L93.66-4.20Q93.66-5.15 93.34-5.83Q93.01-6.52 92.41-6.88Q91.81-7.25 91.01-7.25L91.01-7.25Q90.20-7.25 89.60-6.88Q89.00-6.52 88.67-5.83Q88.34-5.15 88.34-4.20L88.34-4.20Q88.34-3.25 88.67-2.57Q89.00-1.88 89.60-1.52Q90.20-1.15 91.01-1.15ZM100.78 0L99.28 0L102.35-8.40L103.96-8.40L107.03 0L105.50 0L103.14-6.72L103.14-6.72L100.78 0ZM105.55-1.98L100.64-1.98L101.03-3.12L105.17-3.12L105.55-1.98ZM114.84 0.14L114.84 0.14Q113.93 0.14 113.22-0.18Q112.51-0.50 112.12-1.10Q111.72-1.70 111.71-2.53L111.71-2.53L113.23-2.53Q113.23-2.11 113.43-1.78Q113.63-1.45 113.98-1.26Q114.34-1.07 114.84-1.07L114.84-1.07Q115.27-1.07 115.59-1.21Q115.91-1.34 116.08-1.60Q116.26-1.86 116.26-2.21L116.26-2.21Q116.26-2.60 116.07-2.86Q115.88-3.12 115.56-3.30Q115.24-3.48 114.82-3.62Q114.40-3.76 113.93-3.91L113.93-3.91Q112.93-4.25 112.43-4.77Q111.92-5.29 111.92-6.17L111.92-6.17Q111.92-6.90 112.27-7.43Q112.62-7.96 113.25-8.25Q113.88-8.54 114.71-8.54L114.71-8.54Q115.55-8.54 116.18-8.24Q116.81-7.94 117.17-7.41Q117.54-6.88 117.55-6.13L117.55-6.13L116.02-6.13Q116.00-6.44 115.85-6.71Q115.69-6.98 115.40-7.16Q115.10-7.33 114.68-7.33L114.68-7.33Q114.32-7.34 114.04-7.22Q113.76-7.09 113.60-6.86Q113.44-6.62 113.44-6.28L113.44-6.28Q113.44-5.94 113.59-5.72Q113.74-5.50 114.02-5.35Q114.31-5.20 114.70-5.06Q115.08-4.93 115.54-4.78L115.54-4.78Q116.16-4.57 116.67-4.28Q117.18-3.98 117.48-3.52Q117.78-3.05 117.78-2.30L117.78-2.30Q117.78-1.66 117.44-1.10Q117.11-0.54 116.46-0.20Q115.81 0.14 114.84 0.14ZM126.29 0L124.86 0L124.86-7.24L122.39-7.24L122.39-8.40L128.76-8.40L128.76-7.24L126.29-7.24L126.29 0ZM139.21 0L133.79 0L133.79-8.40L139.21-8.40L139.21-7.24L135.23-7.24L135.23-4.82L138.85-4.82L138.85-3.68L135.23-3.68L135.23-1.16L139.21-1.16L139.21 0ZM146.00 0L144.56 0L144.56-8.40L147.58-8.40Q148.57-8.40 149.23-8.06Q149.88-7.72 150.20-7.15Q150.52-6.58 150.52-5.86L150.52-5.86Q150.52-5.18 150.20-4.61Q149.89-4.03 149.23-3.68Q148.57-3.34 147.54-3.34L147.54-3.34L146.00-3.34L146.00 0ZM150.59 0L148.94 0L147.18-3.71L148.74-3.71L150.59 0ZM146.00-7.20L146.00-4.40L147.48-4.40Q148.28-4.40 148.66-4.79Q149.04-5.18 149.04-5.82L149.04-5.82Q149.04-6.44 148.67-6.82Q148.30-7.20 147.48-7.20L147.48-7.20L146.00-7.20ZM158.66 0.14L158.66 0.14Q157.75 0.14 157.04-0.18Q156.34-0.50 155.94-1.10Q155.54-1.70 155.53-2.53L155.53-2.53L157.06-2.53Q157.06-2.11 157.25-1.78Q157.45-1.45 157.81-1.26Q158.16-1.07 158.66-1.07L158.66-1.07Q159.10-1.07 159.41-1.21Q159.73-1.34 159.91-1.60Q160.08-1.86 160.08-2.21L160.08-2.21Q160.08-2.60 159.89-2.86Q159.71-3.12 159.38-3.30Q159.06-3.48 158.64-3.62Q158.22-3.76 157.75-3.91L157.75-3.91Q156.76-4.25 156.25-4.77Q155.75-5.29 155.75-6.17L155.75-6.17Q155.75-6.90 156.10-7.43Q156.44-7.96 157.07-8.25Q157.70-8.54 158.53-8.54L158.53-8.54Q159.37-8.54 160.00-8.24Q160.63-7.94 161.00-7.41Q161.36-6.88 161.38-6.13L161.38-6.13L159.84-6.13Q159.83-6.44 159.67-6.71Q159.52-6.98 159.22-7.16Q158.93-7.33 158.51-7.33L158.51-7.33Q158.15-7.34 157.87-7.22Q157.58-7.09 157.42-6.86Q157.26-6.62 157.26-6.28L157.26-6.28Q157.26-5.94 157.41-5.72Q157.56-5.50 157.85-5.35Q158.14-5.20 158.52-5.06Q158.90-4.93 159.36-4.78L159.36-4.78Q159.98-4.57 160.49-4.28Q161.00-3.98 161.30-3.52Q161.60-3.05 161.60-2.30L161.60-2.30Q161.60-1.66 161.27-1.10Q160.93-0.54 160.28-0.20Q159.64 0.14 158.66 0.14Z"
                              />
                            </svg>
                          </span>
                          <figcaption>
                            <i>
                              <svg className="" aria-hidden="true">
                                <use href="#i-x" />
                              </svg>
                            </i>
                            On a busy photo
                          </figcaption>
                        </figure>
                      </div>
                      <span className="ft">
                        Section 2 / The Logo<i>19</i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Identity in use">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Sample Project
                </span>
                <h2 className="n-h2">
                  One Identity,
                  <br />
                  <span className="n-mu" data-two>
                    On Everything It Touches.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Kordal Coffee Roasters is a sample brand we created from scratch to show a full identity at work. The same mark, colors and voice carry from a
                  coffee bag to a cup, a card and a tote.
                </p>
              </div>
            </div>
            <div className="k3-us n-r">
              <figure className="ph a">
                <Image src={svcKdBag} sizes="(max-width: 1023px) 100vw, 720px" alt="Kordal coffee bag, Kordal sample identity" />
                <span className="n-chip n-glass">Packaging</span>
              </figure>
              <div className="tl lw">
                <svg className="kw" viewBox="-4 -74 344.3 78" aria-hidden="true">
                  <path
                    fill="#F7F1E6"
                    d="M25.10-22.40L22.80-27.25L53.70-57.50Q55.55-59.30 56.13-60.70Q56.70-62.10 56.15-63.08Q55.60-64.05 54.05-64.60L54.05-64.60L51.50-65.25Q50.35-65.60 49.88-66.20Q49.40-66.80 49.40-67.70L49.40-67.70Q49.40-68.80 50.15-69.40Q50.90-70 52.45-70L52.45-70L72-70Q73.60-70 74.35-69.40Q75.10-68.80 75.10-67.70L75.10-67.70Q75.10-66.75 74.48-66.23Q73.85-65.70 72-65.05L72-65.05Q71.20-64.85 70.40-64.45Q69.60-64.05 68.48-63.23Q67.35-62.40 65.58-60.83Q63.80-59.25 61-56.70L61-56.70L25.10-22.40ZM52.95-8.90L35.30-37L47.25-46.85L71.15-8.80Q72.25-7.05 73.38-6.25Q74.50-5.45 75.95-5.10L75.95-5.10Q77.55-4.60 78.13-3.90Q78.70-3.20 78.70-2.30L78.70-2.30Q78.70-1.25 77.93-0.63Q77.15 0 75.55 0L75.55 0L51.40 0Q49.80 0 49.05-0.63Q48.30-1.25 48.30-2.35L48.30-2.35Q48.30-3.25 48.80-3.88Q49.30-4.50 50.20-4.75L50.20-4.75L52.80-5.25Q53.85-5.55 53.90-6.40Q53.95-7.25 52.95-8.90L52.95-8.90ZM28.15-61.65L28.15-8.35Q28.15-7.25 28.70-6.55Q29.25-5.85 30.35-5.50L30.35-5.50L32.90-4.85Q34.15-4.35 34.58-3.80Q35-3.25 35-2.30L35-2.30Q35-1.25 34.27-0.63Q33.55 0 32 0L32 0L8.25 0Q6.70 0 5.95-0.63Q5.20-1.25 5.20-2.30L5.20-2.30Q5.20-4.20 7.30-4.85L7.30-4.85L10.15-5.50Q11.40-5.85 12.03-6.55Q12.65-7.25 12.65-8.35L12.65-8.35L12.65-61.65Q12.65-62.75 12.03-63.45Q11.40-64.15 10.15-64.50L10.15-64.50L7.30-65.15Q5.20-65.80 5.20-67.70L5.20-67.70Q5.20-68.80 5.95-69.40Q6.70-70 8.25-70L8.25-70L32.60-70Q34.15-70 34.88-69.40Q35.60-68.80 35.60-67.70L35.60-67.70Q35.60-65.80 33.50-65.15L33.50-65.15L30.65-64.50Q29.45-64.15 28.80-63.45Q28.15-62.75 28.15-61.65L28.15-61.65Z M161.85-26.75L160.10-26.50Q160.10-33.75 162.15-38.65Q164.20-43.55 167.55-46.03Q170.90-48.50 174.75-48.50L174.75-48.50Q179.50-48.50 182.10-45.80Q184.70-43.10 184.70-38.05L184.70-38.05Q184.70-33.55 182.85-31.35Q181-29.15 178.05-29.15L178.05-29.15Q175.05-29.15 173.50-30.75Q171.95-32.35 171.95-35.20L171.95-35.20L171.95-37Q171.90-38.60 171.20-39.38Q170.50-40.15 168.90-40.15L168.90-40.15Q167.15-40.15 165.53-38.70Q163.90-37.25 162.88-34.30Q161.85-31.35 161.85-26.75L161.85-26.75ZM161.05-45.05L161.05-45.05L161.85-33.70L161.85-8.05Q161.85-6.60 162.43-5.93Q163-5.25 164.50-5L164.50-5L168.80-4.35Q169.95-4.15 170.53-3.60Q171.10-3.05 171.10-2.10L171.10-2.10Q171.10-1.10 170.38-0.55Q169.65 0 168.30 0L168.30 0L144.95 0Q143.55 0 142.90-0.55Q142.25-1.10 142.25-2.05L142.25-2.05Q142.25-2.80 142.70-3.33Q143.15-3.85 144.10-4.20L144.10-4.20L146.05-4.70Q146.95-5 147.38-5.73Q147.80-6.45 147.80-8L147.80-8L147.80-36.55Q147.80-37.85 147.43-38.40Q147.05-38.95 146.20-39.10L146.20-39.10L143.55-39.30Q142.65-39.50 142.25-39.95Q141.85-40.40 141.85-41.10L141.85-41.10Q141.85-41.95 142.35-42.45Q142.85-42.95 144.15-43.45L144.15-43.45L153.25-46.75Q155.70-47.70 156.85-47.98Q158-48.25 158.65-48.25L158.65-48.25Q159.75-48.25 160.30-47.53Q160.85-46.80 161.05-45.05ZM226.15-6.05L226.15-8.35L225.70-8.60L225.70-62.75Q225.70-64 225.33-64.55Q224.95-65.10 224.05-65.25L224.05-65.25L221.45-65.45Q220.55-65.70 220.15-66.15Q219.75-66.60 219.75-67.30L219.75-67.30Q219.75-68.10 220.23-68.60Q220.70-69.10 222.05-69.60L222.05-69.60L231.35-73Q233.25-73.70 234.40-74.03Q235.55-74.35 236.60-74.35L236.60-74.35Q238.15-74.35 238.95-73.48Q239.75-72.60 239.75-71.15L239.75-71.15L239.75-8Q239.75-6.45 240.20-5.73Q240.65-5 241.55-4.70L241.55-4.70L243.45-4.20Q244.40-3.90 244.85-3.38Q245.30-2.85 245.30-2.05L245.30-2.05Q245.30-1.10 244.63-0.55Q243.95 0 242.55 0L242.55 0L232.20 0Q229.60 0 227.88-1.68Q226.15-3.35 226.15-6.05L226.15-6.05ZM189.70-22.35L189.70-22.35Q189.70-30.35 192.88-36.23Q196.05-42.10 201.50-45.30Q206.95-48.50 213.70-48.50L213.70-48.50Q219.65-48.50 224.25-45.73Q228.85-42.95 231.85-37.60L231.85-37.60L228.40-34.75Q225.95-38.85 222.88-40.85Q219.80-42.85 216.25-42.85L216.25-42.85Q212.85-42.85 210.15-40.83Q207.45-38.80 205.90-34.63Q204.35-30.45 204.35-23.90L204.35-23.90Q204.35-17.80 205.85-13.80Q207.35-9.80 209.98-7.83Q212.60-5.85 215.95-5.85L215.95-5.85Q219.60-5.85 222.75-8.03Q225.90-10.20 228.55-14.70L228.55-14.70L230.80-11.85Q226.85-5.70 221.68-2.23Q216.50 1.25 210.25 1.25L210.25 1.25Q204.35 1.25 199.70-1.78Q195.05-4.80 192.38-10.13Q189.70-15.45 189.70-22.35ZM282.60-6.35L282.60-6.35L282.60-7.40L281.65-7.60L281.65-37.45Q281.65-40.95 279.88-42.88Q278.10-44.80 274.85-44.80L274.85-44.80Q271.90-44.80 270.30-43.55Q268.70-42.30 268.70-40.45L268.70-40.45L268.70-36.05Q268.70-33.05 266.70-31.43Q264.70-29.80 261.05-29.80L261.05-29.80Q257.95-29.80 256.35-31.28Q254.75-32.75 254.75-35.30L254.75-35.30Q254.75-38.45 257.35-41.48Q259.95-44.50 265-46.48Q270.05-48.45 277.45-48.45L277.45-48.45Q286.65-48.45 291.13-44.73Q295.60-41 295.60-34.65L295.60-34.65L295.60-8.65Q295.60-7.25 296.18-6.55Q296.75-5.85 297.80-5.85L297.80-5.85Q298.90-5.85 299.45-6.38Q300-6.90 300.40-7.45L300.40-7.45Q300.65-7.80 300.95-8.03Q301.25-8.25 301.70-8.25L301.70-8.25Q302.30-8.25 302.60-7.80Q302.90-7.35 302.90-6.60L302.90-6.60Q302.90-4.90 301.73-3.10Q300.55-1.30 298.23-0.03Q295.90 1.25 292.40 1.25L292.40 1.25Q287.95 1.25 285.28-0.78Q282.60-2.80 282.60-6.35ZM252.65-10.45L252.65-10.45Q252.65-16.70 258.23-20.55Q263.80-24.40 273.80-24.40L273.80-24.40Q277.05-24.40 279.68-23.85Q282.30-23.30 284.20-22.35L284.20-22.35L283.10-19.15Q281.40-19.95 279.63-20.40Q277.85-20.85 275.80-20.85L275.80-20.85Q271.65-20.85 269.33-18.73Q267-16.60 267-12.85L267-12.85Q267-9.10 268.98-7.10Q270.95-5.10 274.10-5.10L274.10-5.10Q276.80-5.10 279.28-6.33Q281.75-7.55 283.45-9.75L283.45-9.75L284.55-6.90Q281.80-3 277.18-0.88Q272.55 1.25 267.35 1.25L267.35 1.25Q260.80 1.25 256.73-2Q252.65-5.25 252.65-10.45ZM328.00-71.15L328.00-71.15L328.00-8Q328.00-6.45 328.43-5.73Q328.85-5 329.75-4.70L329.75-4.70L331.65-4.20Q332.60-3.90 333.05-3.38Q333.50-2.85 333.50-2.05L333.50-2.05Q333.50-1.10 332.85-0.55Q332.20 0 330.75 0L330.75 0L311.05 0Q309.65 0 309.00-0.55Q308.35-1.10 308.35-2.05L308.35-2.05Q308.35-2.80 308.80-3.33Q309.25-3.85 310.20-4.20L310.20-4.20L312.15-4.70Q313.05-5.05 313.48-5.75Q313.90-6.45 313.90-8L313.90-8L313.90-62.75Q313.90-64 313.53-64.55Q313.15-65.10 312.30-65.25L312.30-65.25L309.65-65.45Q308.75-65.70 308.35-66.15Q307.95-66.60 307.95-67.30L307.95-67.30Q307.95-68.10 308.45-68.60Q308.95-69.10 310.25-69.60L310.25-69.60L319.55-73Q321.55-73.75 322.70-74.05Q323.85-74.35 324.70-74.35L324.70-74.35Q326.35-74.35 327.18-73.48Q328.00-72.60 328.00-71.15Z"
                  />
                  <path
                    fill="#F7F1E6"
                    fillRule="evenodd"
                    d="M98 -47.26 C106.88 -51.21 118.78 -43.83 124.6 -30.78 C130.41 -17.73 127.92 -3.94 119.05 0.01 C110.17 3.96 98.27 -3.42 92.45 -16.47 C86.64 -29.52 89.13 -43.31 98 -47.26 Z M101.84 -45 C94.29 -26.35 117.83 -19.27 115.21 -2.25 C122.76 -20.9 99.22 -27.98 101.84 -45 Z"
                  />
                </svg>
                <small>Wordmark on Terracotta</small>
              </div>
              <figure className="ph b">
                <Image src={svcKdCup} sizes="(max-width: 1023px) 100vw, 720px" alt="Kordal takeaway cup, Kordal sample identity" />
                <span className="n-chip n-glass">Cups</span>
              </figure>
              <div className="tl tg">
                <span className="pk">Brand Line</span>
                <p>
                  Roasted Tuesday.
                  <br />
                  In your cup by Friday.
                </p>
              </div>
              <figure className="ph c">
                <Image src={svcKdTote} sizes="(max-width: 1023px) 100vw, 720px" alt="Kordal tote bag, Kordal sample identity" />
                <span className="n-chip n-glass">Merchandise</span>
              </figure>
              <figure className="ph d">
                <Image src={svcKdCards} sizes="(max-width: 1023px) 100vw, 720px" alt="Kordal business cards, Kordal sample identity" />
                <span className="n-chip n-glass">Print</span>
              </figure>
              <div className="tl pa" aria-hidden="true">
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
                <span>
                  <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                    <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                    <path
                      fill="#C9A47A"
                      fillRule="evenodd"
                      d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Four Steps,
                  <br />
                  <span className="n-mu" data-two>
                    One Clear Brand.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  You see the work at every step, and nothing moves forward until you approve it. The examples below come from the Kordal sample project.
                </p>
              </div>
            </div>
            <ol className="k3-hw">
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="vz">
                  <dl className="dn">
                    <div>
                      <dt>Audience</dt>
                      <dd>Home brewers</dd>
                    </div>
                    <div>
                      <dt>Up against</dt>
                      <dd>Supermarket beans</dd>
                    </div>
                    <div>
                      <dt>Difference</dt>
                      <dd>Roasted every week</dd>
                    </div>
                  </dl>
                </div>
                <div className="tx">
                  <span className="nn">Step 01</span>
                  <b>Discover</b>
                  <p>A working session on your audience, competitors and goals. It ends in one clear positioning sentence.</p>
                  <em>
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </span>
                    You approve the positioning
                  </em>
                </div>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="vz">
                  <div className="rt">
                    <span>
                      <svg className="kp" viewBox="0 0 200 200" aria-hidden="true">
                        <circle cx="100" cy="100" r="96" fill="#B4572E" />
                        <circle cx="100" cy="100" r="55" fill="none" stroke="#F7F1E6" strokeWidth="1.4" />
                        <g fill="#F7F1E6">
                          <path
                            transform="translate(71.92 31.54) rotate(-22.3)"
                            d="M-1.95 5.58L-3.81 5.58L-3.81-5.27L-1.95-5.27L-1.95-0.79L2.15-5.27L4.46-5.27L0.44-0.96L4.55 5.58L2.29 5.58L-0.88 0.46L-1.95 1.63L-1.95 5.58Z"
                          />
                          <path
                            transform="translate(83.38 27.89) rotate(-12.98)"
                            d="M-0.01 5.77L-0.01 5.77Q-1.57 5.77-2.77 5.06Q-3.98 4.36-4.66 3.09Q-5.34 1.83-5.34 0.16L-5.34 0.16Q-5.34-1.50-4.66-2.77Q-3.98-4.03-2.77-4.74Q-1.57-5.46-0.01-5.46L-0.01-5.46Q1.59-5.46 2.80-4.74Q4.01-4.03 4.67-2.77Q5.34-1.50 5.34 0.16L5.34 0.16Q5.34 1.83 4.67 3.09Q4.01 4.36 2.80 5.06Q1.59 5.77-0.01 5.77ZM0.01 4.09L0.01 4.09Q1.05 4.09 1.82 3.62Q2.60 3.15 3.01 2.26Q3.43 1.38 3.43 0.16L3.43 0.16Q3.43-1.07 3.01-1.95Q2.60-2.84 1.82-3.31Q1.05-3.78 0.01-3.78L0.01-3.78Q-1.03-3.78-1.81-3.31Q-2.58-2.84-3.01-1.95Q-3.43-1.07-3.43 0.16L-3.43 0.16Q-3.43 1.38-3.01 2.26Q-2.58 3.15-1.81 3.62Q-1.03 4.09 0.01 4.09Z"
                          />
                          <path
                            transform="translate(95.2 26.16) rotate(-3.72)"
                            d="M-1.84 5.58L-3.70 5.58L-3.70-5.27L0.19-5.27Q1.47-5.27 2.32-4.83Q3.16-4.39 3.57-3.65Q3.98-2.91 3.98-1.98L3.98-1.98Q3.98-1.12 3.58-0.37Q3.18 0.37 2.33 0.82Q1.47 1.27 0.14 1.27L0.14 1.27L-1.84 1.27L-1.84 5.58ZM4.08 5.58L1.95 5.58L-0.33 0.79L1.69 0.79L4.08 5.58ZM-1.84-3.72L-1.84-0.11L0.06-0.11Q1.10-0.11 1.59-0.61Q2.08-1.12 2.08-1.94L2.08-1.94Q2.08-2.74 1.60-3.23Q1.12-3.72 0.06-3.72L0.06-3.72L-1.84-3.72Z"
                          />
                          <path
                            transform="translate(106.58 26.29) rotate(5.1)"
                            d="M-0.83 5.58L-4.33 5.58L-4.33-5.27L-0.83-5.27Q1.06-5.27 2.29-4.60Q3.53-3.94 4.12-2.72Q4.72-1.50 4.72 0.17L4.72 0.17Q4.72 1.81 4.12 3.03Q3.53 4.25 2.29 4.91Q1.06 5.58-0.83 5.58L-0.83 5.58ZM-2.47-3.70L-2.47 4.00L-0.92 4.00Q0.49 4.00 1.30 3.54Q2.12 3.08 2.46 2.22Q2.81 1.36 2.81 0.17L2.81 0.17Q2.81-1.04 2.46-1.90Q2.12-2.76 1.30-3.23Q0.49-3.70-0.92-3.70L-0.92-3.70L-2.47-3.70Z"
                          />
                          <path
                            transform="translate(118.33 28.31) rotate(14.34)"
                            d="M-3.07 5.58L-5.01 5.58L-1.04-5.27L1.04-5.27L5.01 5.58L3.04 5.58L-0.02-3.10L-0.02-3.10L-3.07 5.58ZM3.10 3.02L-3.24 3.02L-2.74 1.55L2.60 1.55L3.10 3.02Z"
                          />
                          <path
                            transform="translate(128.62 31.76) rotate(22.76)"
                            d="M3.54 5.58L-3.15 5.58L-3.15-5.27L-1.29-5.27L-1.29 4.12L3.54 4.12L3.54 5.58Z"
                          />
                          <path
                            transform="translate(144.94 41.21) rotate(37.39)"
                            d="M0.02 1.57L0.02 1.57Q-0.51 1.57-0.84 1.24Q-1.16 0.91-1.16 0.46L-1.16 0.46Q-1.16-0.03-0.84-0.35Q-0.51-0.67 0.02-0.67L0.02-0.67Q0.53-0.67 0.85-0.35Q1.18-0.03 1.18 0.46L1.18 0.46Q1.18 0.91 0.85 1.24Q0.53 1.57 0.02 1.57Z"
                          />
                          <path
                            transform="translate(159.11 55.47) rotate(53.01)"
                            d="M0.25 5.77L0.25 5.77Q-1.36 5.77-2.53 5.06Q-3.70 4.36-4.33 3.09Q-4.96 1.83-4.96 0.17L-4.96 0.17Q-4.96-1.50-4.33-2.77Q-3.70-4.03-2.53-4.74Q-1.36-5.46 0.25-5.46L0.25-5.46Q2.19-5.46 3.41-4.50Q4.63-3.55 4.96-1.81L4.96-1.81L2.91-1.81Q2.70-2.73 2.03-3.25Q1.36-3.78 0.23-3.78L0.23-3.78Q-0.79-3.78-1.53-3.31Q-2.26-2.84-2.66-1.95Q-3.05-1.05-3.05 0.17L-3.05 0.17Q-3.05 1.40-2.66 2.27Q-2.26 3.15-1.53 3.62Q-0.79 4.09 0.23 4.09L0.23 4.09Q1.36 4.09 2.03 3.60Q2.70 3.12 2.91 2.25L2.91 2.25L4.96 2.25Q4.65 3.89 3.42 4.83Q2.19 5.77 0.25 5.77Z"
                          />
                          <path
                            transform="translate(165.86 66.25) rotate(62.87)"
                            d="M-0.01 5.77L-0.01 5.77Q-1.57 5.77-2.77 5.06Q-3.98 4.36-4.66 3.09Q-5.34 1.83-5.34 0.16L-5.34 0.16Q-5.34-1.50-4.66-2.77Q-3.98-4.03-2.77-4.74Q-1.57-5.46-0.01-5.46L-0.01-5.46Q1.59-5.46 2.80-4.74Q4.01-4.03 4.67-2.77Q5.34-1.50 5.34 0.16L5.34 0.16Q5.34 1.83 4.67 3.09Q4.01 4.36 2.80 5.06Q1.59 5.77-0.01 5.77ZM0.01 4.09L0.01 4.09Q1.05 4.09 1.82 3.62Q2.60 3.15 3.01 2.26Q3.43 1.38 3.43 0.16L3.43 0.16Q3.43-1.07 3.01-1.95Q2.60-2.84 1.82-3.31Q1.05-3.78 0.01-3.78L0.01-3.78Q-1.03-3.78-1.81-3.31Q-2.58-2.84-3.01-1.95Q-3.43-1.07-3.43 0.16L-3.43 0.16Q-3.43 1.38-3.01 2.26Q-2.58 3.15-1.81 3.62Q-1.03 4.09 0.01 4.09Z"
                          />
                          <path
                            transform="translate(170.28 76.82) rotate(71.75)"
                            d="M-1.30 5.58L-3.16 5.58L-3.16-5.27L3.77-5.27L3.77-3.77L-1.30-3.77L-1.30-0.59L2.84-0.59L2.84 0.88L-1.30 0.88L-1.30 5.58Z"
                          />
                          <path
                            transform="translate(172.73 86.37) rotate(79.38)"
                            d="M-1.30 5.58L-3.16 5.58L-3.16-5.27L3.77-5.27L3.77-3.77L-1.30-3.77L-1.30-0.59L2.84-0.59L2.84 0.88L-1.30 0.88L-1.30 5.58Z"
                          />
                          <path
                            transform="translate(173.91 96.35) rotate(87.17)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(173.71 106.59) rotate(95.11)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(170.53 122.4) rotate(107.62)"
                            d="M-1.84 5.58L-3.70 5.58L-3.70-5.27L0.19-5.27Q1.47-5.27 2.32-4.83Q3.16-4.39 3.57-3.65Q3.98-2.91 3.98-1.98L3.98-1.98Q3.98-1.12 3.58-0.37Q3.18 0.37 2.33 0.82Q1.47 1.27 0.14 1.27L0.14 1.27L-1.84 1.27L-1.84 5.58ZM4.08 5.58L1.95 5.58L-0.33 0.79L1.69 0.79L4.08 5.58ZM-1.84-3.72L-1.84-0.11L0.06-0.11Q1.10-0.11 1.59-0.61Q2.08-1.12 2.08-1.94L2.08-1.94Q2.08-2.74 1.60-3.23Q1.12-3.72 0.06-3.72L0.06-3.72L-1.84-3.72Z"
                          />
                          <path
                            transform="translate(166.01 133.45) rotate(116.88)"
                            d="M-0.01 5.77L-0.01 5.77Q-1.57 5.77-2.77 5.06Q-3.98 4.36-4.66 3.09Q-5.34 1.83-5.34 0.16L-5.34 0.16Q-5.34-1.50-4.66-2.77Q-3.98-4.03-2.77-4.74Q-1.57-5.46-0.01-5.46L-0.01-5.46Q1.59-5.46 2.80-4.74Q4.01-4.03 4.67-2.77Q5.34-1.50 5.34 0.16L5.34 0.16Q5.34 1.83 4.67 3.09Q4.01 4.36 2.80 5.06Q1.59 5.77-0.01 5.77ZM0.01 4.09L0.01 4.09Q1.05 4.09 1.82 3.62Q2.60 3.15 3.01 2.26Q3.43 1.38 3.43 0.16L3.43 0.16Q3.43-1.07 3.01-1.95Q2.60-2.84 1.82-3.31Q1.05-3.78 0.01-3.78L0.01-3.78Q-1.03-3.78-1.81-3.31Q-2.58-2.84-3.01-1.95Q-3.43-1.07-3.43 0.16L-3.43 0.16Q-3.43 1.38-3.01 2.26Q-2.58 3.15-1.81 3.62Q-1.03 4.09 0.01 4.09Z"
                          />
                          <path
                            transform="translate(159.45 144.06) rotate(126.54)"
                            d="M-3.07 5.58L-5.01 5.58L-1.04-5.27L1.04-5.27L5.01 5.58L3.04 5.58L-0.02-3.10L-0.02-3.10L-3.07 5.58ZM3.10 3.02L-3.24 3.02L-2.74 1.55L2.60 1.55L3.10 3.02Z"
                          />
                          <path
                            transform="translate(152.13 152.52) rotate(135.22)"
                            d="M0.12 5.77L0.12 5.77Q-1.06 5.77-1.98 5.35Q-2.89 4.93-3.40 4.15Q-3.91 3.38-3.93 2.31L-3.93 2.31L-1.96 2.31Q-1.96 2.85-1.71 3.28Q-1.45 3.70-0.99 3.95Q-0.53 4.20 0.12 4.20L0.12 4.20Q0.67 4.20 1.08 4.02Q1.50 3.84 1.72 3.51Q1.95 3.18 1.95 2.73L1.95 2.73Q1.95 2.22 1.70 1.88Q1.46 1.55 1.05 1.32Q0.63 1.08 0.09 0.91Q-0.46 0.73-1.06 0.53L-1.06 0.53Q-2.35 0.09-3.00-0.58Q-3.65-1.26-3.65-2.39L-3.65-2.39Q-3.65-3.33-3.20-4.01Q-2.75-4.70-1.94-5.08Q-1.12-5.46-0.05-5.46L-0.05-5.46Q1.03-5.46 1.84-5.07Q2.66-4.68 3.13-3.99Q3.60-3.30 3.62-2.34L3.62-2.34L1.64-2.34Q1.62-2.74 1.42-3.09Q1.22-3.44 0.84-3.67Q0.46-3.89-0.09-3.89L-0.09-3.89Q-0.55-3.91-0.91-3.74Q-1.28-3.58-1.49-3.28Q-1.70-2.98-1.70-2.53L-1.70-2.53Q-1.70-2.09-1.50-1.81Q-1.31-1.52-0.94-1.33Q-0.57-1.13-0.07-0.96Q0.43-0.79 1.02-0.59L1.02-0.59Q1.82-0.33 2.48 0.05Q3.14 0.43 3.53 1.04Q3.91 1.64 3.91 2.60L3.91 2.60Q3.91 3.44 3.48 4.16Q3.05 4.88 2.21 5.32Q1.37 5.77 0.12 5.77Z"
                          />
                          <path
                            transform="translate(144.22 159.33) rotate(143.3)"
                            d="M0.92 5.58L-0.92 5.58L-0.92-3.77L-4.12-3.77L-4.12-5.27L4.12-5.27L4.12-3.77L0.92-3.77L0.92 5.58Z"
                          />
                          <path
                            transform="translate(135.55 164.9) rotate(151.29)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(125.97 169.29) rotate(159.46)"
                            d="M-1.84 5.58L-3.70 5.58L-3.70-5.27L0.19-5.27Q1.47-5.27 2.32-4.83Q3.16-4.39 3.57-3.65Q3.98-2.91 3.98-1.98L3.98-1.98Q3.98-1.12 3.58-0.37Q3.18 0.37 2.33 0.82Q1.47 1.27 0.14 1.27L0.14 1.27L-1.84 1.27L-1.84 5.58ZM4.08 5.58L1.95 5.58L-0.33 0.79L1.69 0.79L4.08 5.58ZM-1.84-3.72L-1.84-0.11L0.06-0.11Q1.10-0.11 1.59-0.61Q2.08-1.12 2.08-1.94L2.08-1.94Q2.08-2.74 1.60-3.23Q1.12-3.72 0.06-3.72L0.06-3.72L-1.84-3.72Z"
                          />
                          <path
                            transform="translate(115.74 172.31) rotate(167.72)"
                            d="M0.12 5.77L0.12 5.77Q-1.06 5.77-1.98 5.35Q-2.89 4.93-3.40 4.15Q-3.91 3.38-3.93 2.31L-3.93 2.31L-1.96 2.31Q-1.96 2.85-1.71 3.28Q-1.45 3.70-0.99 3.95Q-0.53 4.20 0.12 4.20L0.12 4.20Q0.67 4.20 1.08 4.02Q1.50 3.84 1.72 3.51Q1.95 3.18 1.95 2.73L1.95 2.73Q1.95 2.22 1.70 1.88Q1.46 1.55 1.05 1.32Q0.63 1.08 0.09 0.91Q-0.46 0.73-1.06 0.53L-1.06 0.53Q-2.35 0.09-3.00-0.58Q-3.65-1.26-3.65-2.39L-3.65-2.39Q-3.65-3.33-3.20-4.01Q-2.75-4.70-1.94-5.08Q-1.12-5.46-0.05-5.46L-0.05-5.46Q1.03-5.46 1.84-5.07Q2.66-4.68 3.13-3.99Q3.60-3.30 3.62-2.34L3.62-2.34L1.64-2.34Q1.62-2.74 1.42-3.09Q1.22-3.44 0.84-3.67Q0.46-3.89-0.09-3.89L-0.09-3.89Q-0.55-3.91-0.91-3.74Q-1.28-3.58-1.49-3.28Q-1.70-2.98-1.70-2.53L-1.70-2.53Q-1.70-2.09-1.50-1.81Q-1.31-1.52-0.94-1.33Q-0.57-1.13-0.07-0.96Q0.43-0.79 1.02-0.59L1.02-0.59Q1.82-0.33 2.48 0.05Q3.14 0.43 3.53 1.04Q3.91 1.64 3.91 2.60L3.91 2.60Q3.91 3.44 3.48 4.16Q3.05 4.88 2.21 5.32Q1.37 5.77 0.12 5.77Z"
                          />
                          <path
                            transform="translate(96.63 173.92) rotate(182.61)"
                            d="M0.02 1.57L0.02 1.57Q-0.51 1.57-0.84 1.24Q-1.16 0.91-1.16 0.46L-1.16 0.46Q-1.16-0.03-0.84-0.35Q-0.51-0.67 0.02-0.67L0.02-0.67Q0.53-0.67 0.85-0.35Q1.18-0.03 1.18 0.46L1.18 0.46Q1.18 0.91 0.85 1.24Q0.53 1.57 0.02 1.57Z"
                          />
                          <path
                            transform="translate(77.59 170.52) rotate(197.63)"
                            d="M-1.84 5.58L-3.70 5.58L-3.70-5.27L0.19-5.27Q1.47-5.27 2.32-4.83Q3.16-4.39 3.57-3.65Q3.98-2.91 3.98-1.98L3.98-1.98Q3.98-1.12 3.58-0.37Q3.18 0.37 2.33 0.82Q1.47 1.27 0.14 1.27L0.14 1.27L-1.84 1.27L-1.84 5.58ZM4.08 5.58L1.95 5.58L-0.33 0.79L1.69 0.79L4.08 5.58ZM-1.84-3.72L-1.84-0.11L0.06-0.11Q1.10-0.11 1.59-0.61Q2.08-1.12 2.08-1.94L2.08-1.94Q2.08-2.74 1.60-3.23Q1.12-3.72 0.06-3.72L0.06-3.72L-1.84-3.72Z"
                          />
                          <path
                            transform="translate(66.54 166) rotate(206.89)"
                            d="M-0.01 5.77L-0.01 5.77Q-1.57 5.77-2.77 5.06Q-3.98 4.36-4.66 3.09Q-5.34 1.83-5.34 0.16L-5.34 0.16Q-5.34-1.50-4.66-2.77Q-3.98-4.03-2.77-4.74Q-1.57-5.46-0.01-5.46L-0.01-5.46Q1.59-5.46 2.80-4.74Q4.01-4.03 4.67-2.77Q5.34-1.50 5.34 0.16L5.34 0.16Q5.34 1.83 4.67 3.09Q4.01 4.36 2.80 5.06Q1.59 5.77-0.01 5.77ZM0.01 4.09L0.01 4.09Q1.05 4.09 1.82 3.62Q2.60 3.15 3.01 2.26Q3.43 1.38 3.43 0.16L3.43 0.16Q3.43-1.07 3.01-1.95Q2.60-2.84 1.82-3.31Q1.05-3.78 0.01-3.78L0.01-3.78Q-1.03-3.78-1.81-3.31Q-2.58-2.84-3.01-1.95Q-3.43-1.07-3.43 0.16L-3.43 0.16Q-3.43 1.38-3.01 2.26Q-2.58 3.15-1.81 3.62Q-1.03 4.09 0.01 4.09Z"
                          />
                          <path
                            transform="translate(55.93 159.45) rotate(216.55)"
                            d="M-3.07 5.58L-5.01 5.58L-1.04-5.27L1.04-5.27L5.01 5.58L3.04 5.58L-0.02-3.10L-0.02-3.10L-3.07 5.58ZM3.10 3.02L-3.24 3.02L-2.74 1.55L2.60 1.55L3.10 3.02Z"
                          />
                          <path
                            transform="translate(47.47 152.12) rotate(225.23)"
                            d="M0.12 5.77L0.12 5.77Q-1.06 5.77-1.98 5.35Q-2.89 4.93-3.40 4.15Q-3.91 3.38-3.93 2.31L-3.93 2.31L-1.96 2.31Q-1.96 2.85-1.71 3.28Q-1.45 3.70-0.99 3.95Q-0.53 4.20 0.12 4.20L0.12 4.20Q0.67 4.20 1.08 4.02Q1.50 3.84 1.72 3.51Q1.95 3.18 1.95 2.73L1.95 2.73Q1.95 2.22 1.70 1.88Q1.46 1.55 1.05 1.32Q0.63 1.08 0.09 0.91Q-0.46 0.73-1.06 0.53L-1.06 0.53Q-2.35 0.09-3.00-0.58Q-3.65-1.26-3.65-2.39L-3.65-2.39Q-3.65-3.33-3.20-4.01Q-2.75-4.70-1.94-5.08Q-1.12-5.46-0.05-5.46L-0.05-5.46Q1.03-5.46 1.84-5.07Q2.66-4.68 3.13-3.99Q3.60-3.30 3.62-2.34L3.62-2.34L1.64-2.34Q1.62-2.74 1.42-3.09Q1.22-3.44 0.84-3.67Q0.46-3.89-0.09-3.89L-0.09-3.89Q-0.55-3.91-0.91-3.74Q-1.28-3.58-1.49-3.28Q-1.70-2.98-1.70-2.53L-1.70-2.53Q-1.70-2.09-1.50-1.81Q-1.31-1.52-0.94-1.33Q-0.57-1.13-0.07-0.96Q0.43-0.79 1.02-0.59L1.02-0.59Q1.82-0.33 2.48 0.05Q3.14 0.43 3.53 1.04Q3.91 1.64 3.91 2.60L3.91 2.60Q3.91 3.44 3.48 4.16Q3.05 4.88 2.21 5.32Q1.37 5.77 0.12 5.77Z"
                          />
                          <path
                            transform="translate(40.66 144.21) rotate(233.31)"
                            d="M0.92 5.58L-0.92 5.58L-0.92-3.77L-4.12-3.77L-4.12-5.27L4.12-5.27L4.12-3.77L0.92-3.77L0.92 5.58Z"
                          />
                          <path
                            transform="translate(35.09 135.53) rotate(241.3)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(30.51 125.43) rotate(249.9)"
                            d="M-0.83 5.58L-4.33 5.58L-4.33-5.27L-0.83-5.27Q1.06-5.27 2.29-4.60Q3.53-3.94 4.12-2.72Q4.72-1.50 4.72 0.17L4.72 0.17Q4.72 1.81 4.12 3.03Q3.53 4.25 2.29 4.91Q1.06 5.58-0.83 5.58L-0.83 5.58ZM-2.47-3.70L-2.47 4.00L-0.92 4.00Q0.49 4.00 1.30 3.54Q2.12 3.08 2.46 2.22Q2.81 1.36 2.81 0.17L2.81 0.17Q2.81-1.04 2.46-1.90Q2.12-2.76 1.30-3.23Q0.49-3.70-0.92-3.70L-0.92-3.70L-2.47-3.70Z"
                          />
                          <path
                            transform="translate(26.27 106.28) rotate(265.13)"
                            d="M-2.30 5.58L-4.49 5.58L-7.37-5.27L-5.39-5.27L-3.36 3.46L-3.36 3.46L-1.00-5.27L1.06-5.27L3.34 3.47L3.34 3.47L5.39-5.27L7.39-5.27L4.43 5.58L2.22 5.58L-0.01-2.63L-0.01-2.63L-2.30 5.58Z"
                          />
                          <path
                            transform="translate(26.32 93.09) rotate(275.36)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(27.98 82.98) rotate(283.3)"
                            d="M3.63 5.58L-3.38 5.58L-3.38-5.27L3.63-5.27L3.63-3.77L-1.52-3.77L-1.52-0.65L3.16-0.65L3.16 0.82L-1.52 0.82L-1.52 4.08L3.63 4.08L3.63 5.58Z"
                          />
                          <path
                            transform="translate(31.16 72.84) rotate(291.53)"
                            d="M-1.95 5.58L-3.81 5.58L-3.81-5.27L-1.95-5.27L-1.95-0.79L2.15-5.27L4.46-5.27L0.44-0.96L4.55 5.58L2.29 5.58L-0.88 0.46L-1.95 1.63L-1.95 5.58Z"
                          />
                          <path
                            transform="translate(35.66 63.44) rotate(299.61)"
                            d="M3.54 5.58L-3.15 5.58L-3.15-5.27L-1.29-5.27L-1.29 4.12L3.54 4.12L3.54 5.58Z"
                          />
                          <path
                            transform="translate(41.37 54.84) rotate(307.6)"
                            d="M0.93 5.58L-0.93 5.58L-0.93 1.67L-4.54-5.27L-2.43-5.27L0.22 0.25L-0.19 0.25L2.46-5.27L4.56-5.27L0.93 1.67L0.93 5.58Z"
                          />
                          <path
                            transform="translate(55.06 41.21) rotate(322.61)"
                            d="M0.02 1.57L0.02 1.57Q-0.51 1.57-0.84 1.24Q-1.16 0.91-1.16 0.46L-1.16 0.46Q-1.16-0.03-0.84-0.35Q-0.51-0.67 0.02-0.67L0.02-0.67Q0.53-0.67 0.85-0.35Q1.18-0.03 1.18 0.46L1.18 0.46Q1.18 0.91 0.85 1.24Q0.53 1.57 0.02 1.57Z"
                          />
                        </g>
                        <path
                          fill="#F7F1E6"
                          fillRule="evenodd"
                          d="M88.61 74.42 C98.22 70.14 111.1 78.13 117.39 92.26 C123.68 106.38 121 121.3 111.39 125.58 C101.78 129.86 88.9 121.87 82.61 107.74 C76.32 93.62 79 78.7 88.61 74.42 Z M92.76 76.86 C84.59 97.05 110.07 104.71 107.24 123.14 C115.41 102.95 89.93 95.29 92.76 76.86 Z"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg className="kc" viewBox="-4 -48.00 298.04 54.00" aria-hidden="true">
                        <path
                          fill="#2B1810"
                          d="M11.46 0L4.26 0L4.26-42L11.46-42L11.46-24.66L27.30-42L36.24-42L20.70-25.32L36.60 0L27.84 0L15.60-19.80L11.46-15.30L11.46 0Z M117.90 0L110.70 0L110.70-42L125.76-42Q130.74-42 134.01-40.29Q137.28-38.58 138.87-35.73Q140.46-32.88 140.46-29.28L140.46-29.28Q140.46-25.92 138.90-23.04Q137.34-20.16 134.04-18.42Q130.74-16.68 125.58-16.68L125.58-16.68L117.90-16.68L117.90 0ZM140.82 0L132.60 0L123.78-18.54L131.58-18.54L140.82 0ZM117.90-36L117.90-22.02L125.28-22.02Q129.30-22.02 131.19-23.97Q133.08-25.92 133.08-29.10L133.08-29.10Q133.08-32.22 131.22-34.11Q129.36-36 125.28-36L125.28-36L117.90-36ZM172.26 0L158.70 0L158.70-42L172.26-42Q179.58-42 184.35-39.42Q189.12-36.84 191.43-32.13Q193.74-27.42 193.74-20.94L193.74-20.94Q193.74-14.58 191.43-9.87Q189.12-5.16 184.35-2.58Q179.58 0 172.26 0L172.26 0ZM165.90-35.94L165.90-6.12L171.90-6.12Q177.36-6.12 180.51-7.89Q183.66-9.66 185.01-12.99Q186.36-16.32 186.36-20.94L186.36-20.94Q186.36-25.62 185.01-28.95Q183.66-32.28 180.51-34.11Q177.36-35.94 171.90-35.94L171.90-35.94L165.90-35.94ZM213.54 0L206.04 0L221.40-42L229.44-42L244.80 0L237.18 0L225.36-33.60L225.36-33.60L213.54 0ZM237.42-9.90L212.88-9.90L214.80-15.60L235.50-15.60L237.42-9.90ZM287.28 0L261.36 0L261.36-42L268.56-42L268.56-5.64L287.28-5.64L287.28 0Z"
                        />
                        <path
                          fill="#B4572E"
                          fillRule="evenodd"
                          d="M63.5 -40.57 C70.85 -43.84 80.7 -37.73 85.52 -26.92 C90.33 -16.12 88.27 -4.7 80.92 -1.43 C73.57 1.84 63.72 -4.27 58.9 -15.08 C54.09 -25.88 56.15 -37.3 63.5 -40.57 Z M66.67 -38.7 C60.42 -23.25 79.91 -17.39 77.75 -3.3 C84 -18.75 64.51 -24.61 66.67 -38.7 Z"
                        />
                      </svg>
                    </span>
                    <span className="on">
                      <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                        <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                        <path
                          fill="#B4572E"
                          fillRule="evenodd"
                          d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="tx">
                  <span className="nn">Step 02</span>
                  <b>Directions</b>
                  <p>Two to three distinct logo routes, each shown on real applications, so you can compare them properly.</p>
                  <em>
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </span>
                    You choose one route
                  </em>
                </div>
              </li>
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="vz">
                  <div className="rf">
                    <svg className="ka" viewBox="0 0 100 122" aria-hidden="true">
                      <path fill="#2B1810" d="M0 122 L0 50 A50 50 0 0 1 100 50 L100 122 Z" />
                      <path
                        fill="#B4572E"
                        fillRule="evenodd"
                        d="M40.65 52.99 C48.54 49.48 59.12 56.03 64.29 67.64 C69.45 79.24 67.25 91.5 59.35 95.01 C51.46 98.52 40.88 91.97 35.71 80.36 C30.55 68.76 32.75 56.5 40.65 52.99 Z M44.06 54.99 C37.34 71.58 58.27 77.87 55.94 93.01 C62.66 76.42 41.73 70.13 44.06 54.99 Z"
                      />
                    </svg>
                    <div className="dt">
                      <i style={{ background: "#2B1810" }} />
                      <i style={{ background: "#B4572E" }} />
                      <i style={{ background: "#C9A47A" }} />
                      <i style={{ background: "#EADFCB" }} />
                    </div>
                    <svg className="aa" viewBox="2.9 -140 253.5 142.5" aria-hidden="true">
                      <path
                        fill="#2B1810"
                        d="M34.10-46.50L34.80-56.90L93.90-56.90L94.40-46.50L34.10-46.50ZM46.50-4.60L46.50-4.60Q46.50-2.50 45.05-1.25Q43.60 0 40.40 0L40.40 0L9 0Q5.90 0 4.40-1.25Q2.90-2.50 2.90-4.60L2.90-4.60Q2.90-6.10 3.75-7.15Q4.60-8.20 6.80-9.30L6.80-9.30L10.10-10.60Q13.10-12.10 14.75-14.50Q16.40-16.90 18.30-23L18.30-23L50.30-120.80Q51.60-125.20 51-127.15Q50.40-129.10 46.90-130.30L46.90-130.30Q44.10-131.20 43-132.45Q41.90-133.70 41.90-135.50L41.90-135.50Q41.90-137.60 43.40-138.80Q44.90-140 48.10-140L48.10-140L96.90-140Q100.10-140 101.60-138.80Q103.10-137.60 103.10-135.50L103.10-135.50Q103.10-133.60 101.95-132.40Q100.80-131.20 98.30-130.40L98.30-130.40Q95.60-129.60 95.10-128.10Q94.60-126.60 95.70-123.20L95.70-123.20L129.70-20.70Q131.30-15.70 133.10-13.35Q134.90-11 138.20-10L138.20-10Q141.10-8.90 142.10-7.70Q143.10-6.50 143.10-4.60L143.10-4.60Q143.10-2.50 141.60-1.25Q140.10 0 136.90 0L136.90 0L92.80 0Q89.70 0 88.20-1.25Q86.70-2.50 86.70-4.60L86.70-4.60Q86.70-6.40 87.75-7.50Q88.80-8.60 91-9.30L91-9.30L96.70-10.50Q99.30-11.30 99.20-13.10Q99.10-14.90 97.90-18.80L97.90-18.80L62.50-128L65.80-130L31.50-24.60Q30.20-20.50 30.20-17.85Q30.20-15.20 31.85-13.55Q33.50-11.90 36.90-10.50L36.90-10.50L42.30-9.20Q44.30-8.40 45.40-7.40Q46.50-6.40 46.50-4.60ZM215.80-12.70L215.80-12.70L215.80-14.80L213.90-15.20L213.90-74.90Q213.90-81.90 210.35-85.75Q206.80-89.60 200.30-89.60L200.30-89.60Q194.40-89.60 191.20-87.10Q188-84.60 188-80.90L188-80.90L188-72.10Q188-66.10 184-62.85Q180-59.60 172.70-59.60L172.70-59.60Q166.50-59.60 163.30-62.55Q160.10-65.50 160.10-70.60L160.10-70.60Q160.10-76.90 165.30-82.95Q170.50-89 180.60-92.95Q190.70-96.90 205.50-96.90L205.50-96.90Q223.90-96.90 232.85-89.45Q241.80-82 241.80-69.30L241.80-69.30L241.80-17.30Q241.80-14.50 242.95-13.10Q244.10-11.70 246.20-11.70L246.20-11.70Q248.40-11.70 249.50-12.75Q250.60-13.80 251.40-14.90L251.40-14.90Q251.90-15.60 252.50-16.05Q253.10-16.50 254-16.50L254-16.50Q255.20-16.50 255.80-15.60Q256.40-14.70 256.40-13.20L256.40-13.20Q256.40-9.80 254.05-6.20Q251.70-2.60 247.05-0.05Q242.40 2.50 235.40 2.50L235.40 2.50Q226.50 2.50 221.15-1.55Q215.80-5.60 215.80-12.70ZM155.90-20.90L155.90-20.90Q155.90-33.40 167.05-41.10Q178.20-48.80 198.20-48.80L198.20-48.80Q204.70-48.80 209.95-47.70Q215.20-46.60 219-44.70L219-44.70L216.80-38.30Q213.40-39.90 209.85-40.80Q206.30-41.70 202.20-41.70L202.20-41.70Q193.90-41.70 189.25-37.45Q184.60-33.20 184.60-25.70L184.60-25.70Q184.60-18.20 188.55-14.20Q192.50-10.20 198.80-10.20L198.80-10.20Q204.20-10.20 209.15-12.65Q214.10-15.10 217.50-19.50L217.50-19.50L219.70-13.80Q214.20-6 204.95-1.75Q195.70 2.50 185.30 2.50L185.30 2.50Q172.20 2.50 164.05-4Q155.90-10.50 155.90-20.90Z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="tx">
                  <span className="nn">Step 03</span>
                  <b>Refine</b>
                  <p>The chosen route grows into the full system: logo suite, colors, type, voice and guidelines.</p>
                  <em>
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </span>
                    You review every piece
                  </em>
                </div>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="vz">
                  <ul className="fs">
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-layers" />
                      </svg>
                      01_Logo
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-layers" />
                      </svg>
                      02_Color
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-layers" />
                      </svg>
                      03_Type
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-layers" />
                      </svg>
                      04_Guidelines
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-layers" />
                      </svg>
                      05_Launch_Files
                    </li>
                  </ul>
                </div>
                <div className="tx">
                  <span className="nn">Step 04</span>
                  <b>Deliver</b>
                  <p>Every file, named and organized, with guidelines and templates ready to use.</p>
                  <em>
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </span>
                    You own every file
                  </em>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="n-sec mi" aria-label="What you receive">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  What You Receive
                </span>
                <h2 className="n-h2">
                  Every File,
                  <br />
                  <span className="n-mu" data-two>
                    Named And Ready.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  At handover Kordal received one organized brand kit, with every file named so anyone can find the right one. Once the project is paid, the
                  logo, source files and guidelines are yours.
                </p>
              </div>
            </div>
            <div className="k3-kt n-r">
              <div className="kh">
                <div className="fn">
                  <span className="fi" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-layers" />
                    </svg>
                  </span>
                  <div>
                    <b>Kordal_Brand_Kit</b>
                    <small>Five folders, every file named for the person who needs it</small>
                  </div>
                </div>
              </div>
              <div className="fl">
                <div className="fd">
                  <div className="ap">
                    <span className="ai" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-pen-tool" />
                      </svg>
                    </span>
                    <small>4 files</small>
                  </div>
                  <span className="nm">01_Logo</span>
                  <ul>
                    <li>Kordal_Primary_FullColor.svg</li>
                    <li>Kordal_Wordmark_Cream.png</li>
                    <li>Kordal_Symbol_Roast.svg</li>
                    <li>Kordal_OneColor_Black.eps</li>
                  </ul>
                  <div className="fx">
                    <span>SVG</span>
                    <span>PNG</span>
                    <span>EPS</span>
                    <span>PDF</span>
                  </div>
                </div>
                <div className="fd">
                  <div className="ap">
                    <span className="ai" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-palette" />
                      </svg>
                    </span>
                    <small>3 files</small>
                  </div>
                  <span className="nm">02_Color</span>
                  <ul>
                    <li>Kordal_Palette_Screen.pdf</li>
                    <li>Kordal_Palette_Print.pdf</li>
                    <li>Kordal_Contrast_Pairs.pdf</li>
                  </ul>
                  <div className="fx">
                    <span>PDF</span>
                  </div>
                </div>
                <div className="fd">
                  <div className="ap">
                    <span className="ai" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-type" />
                      </svg>
                    </span>
                    <small>3 files</small>
                  </div>
                  <span className="nm">03_Type</span>
                  <ul>
                    <li>Fraunces, four weights</li>
                    <li>DM Sans, four weights</li>
                    <li>Kordal_Type_Scale.pdf</li>
                  </ul>
                  <div className="fx">
                    <span>Font Files</span>
                    <span>PDF</span>
                  </div>
                </div>
                <div className="fd">
                  <div className="ap">
                    <span className="ai" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-file-text" />
                      </svg>
                    </span>
                    <small>2 files</small>
                  </div>
                  <span className="nm">04_Guidelines</span>
                  <ul>
                    <li>Kordal_Brand_Guidelines.pdf</li>
                    <li>Kordal_Voice_Guide.pdf</li>
                  </ul>
                  <div className="fx">
                    <span>PDF</span>
                  </div>
                </div>
                <div className="fd">
                  <div className="ap">
                    <span className="ai" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-rocket" />
                      </svg>
                    </span>
                    <small>3 files</small>
                  </div>
                  <span className="nm">05_Launch_Files</span>
                  <ul>
                    <li>Kordal_Social_Kit.fig</li>
                    <li>Kordal_Business_Card.pdf</li>
                    <li>Kordal_Email_Signature.html</li>
                  </ul>
                  <div className="fx">
                    <span>Figma</span>
                    <span>PDF</span>
                    <span>HTML</span>
                  </div>
                </div>
              </div>
            </div>
            <ul className="k3-wu">
              <li className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="mg" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-users" />
                    </svg>
                  </span>
                  <span className="nn">01</span>
                </div>
                <b>For You</b>
                <p>Social posts, slides and documents, with the logo ready to drop in.</p>
                <div className="ft">
                  <small>They use</small>
                  <span className="fx">
                    <i>PNG</i>
                    <i>PDF</i>
                  </span>
                </div>
                <span className="fe">
                  <svg className="" aria-hidden="true">
                    <use href="#i-file-text" />
                  </svg>
                  Kordal_Wordmark_Cream.png
                </span>
              </li>
              <li className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="mg" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-file-text" />
                    </svg>
                  </span>
                  <span className="nn">02</span>
                </div>
                <b>For Printers</b>
                <p>Bags, cups, cards and signs, with exact print colors for each.</p>
                <div className="ft">
                  <small>They use</small>
                  <span className="fx">
                    <i>PDF</i>
                    <i>EPS</i>
                  </span>
                </div>
                <span className="fe">
                  <svg className="" aria-hidden="true">
                    <use href="#i-file-text" />
                  </svg>
                  Kordal_Palette_Print.pdf
                </span>
              </li>
              <li className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="mg" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-pen-tool" />
                    </svg>
                  </span>
                  <span className="nn">03</span>
                </div>
                <b>For Designers</b>
                <p>New layouts built from the same type, colors and grid.</p>
                <div className="ft">
                  <small>They use</small>
                  <span className="fx">
                    <i>Figma</i>
                    <i>AI</i>
                  </span>
                </div>
                <span className="fe">
                  <svg className="" aria-hidden="true">
                    <use href="#i-file-text" />
                  </svg>
                  Kordal_Social_Kit.fig
                </span>
              </li>
              <li className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="tp">
                  <span className="mg" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-code-xml" />
                    </svg>
                  </span>
                  <span className="nn">04</span>
                </div>
                <b>For Developers</b>
                <p>Sharp logos and exact color codes for the website.</p>
                <div className="ft">
                  <small>They use</small>
                  <span className="fx">
                    <i>SVG</i>
                    <i>PDF</i>
                  </span>
                </div>
                <span className="fe">
                  <svg className="" aria-hidden="true">
                    <use href="#i-file-text" />
                  </svg>
                  Kordal_Symbol_Roast.svg
                </span>
              </li>
            </ul>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Client reviews">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Client Reviews
                </span>
                <h2 className="n-h2">
                  What Clients Say
                  <br />
                  <span className="n-mu">After Launch.</span>
                </h2>
              </div>
              <div className="rt">
                <Link className="n-link" href={ROUTES.reviews}>
                  Read All Reviews
                  <svg className="" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="n-rv">
              <Link className="n-c gl rate n-r" href={ROUTES.reviews}>
                <div className="n-top">
                  <span className="n-k">Client Reviews</span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </div>
                <div className="n-end">
                  <span className="n-num">
                    130<sup>+</sup>
                  </span>
                  <p>Five-star reviews from clients in 6 countries since 2020.</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "18px" }}>
                    <span className="n-avs" aria-hidden="true">
                      <Image src={avatarsA1} sizes="48px" alt="" />
                      <Image src={avatarsA4} sizes="48px" alt="" />
                      <Image src={avatarsA5} sizes="48px" alt="" />
                      <Image src={avatarsA2} sizes="48px" alt="" />
                    </span>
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
                  </div>
                </div>
              </Link>
              <figure className="n-c mt n-q n-r">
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
                <blockquote>
                  “Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking
                  for design-wise and quite functional! Would certainly work with him again.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersKorstone} sizes="48px" alt="" />
                  <span>
                    <b>korstone</b>
                    <span>Website Design · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
              <figure className="n-c mt n-q n-r">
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
                <blockquote>
                  “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersAhmedKhalaf} sizes="48px" alt="" />
                  <span>
                    <b>Ahmed Khalaf</b>
                    <span>Repeat Client · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Frequently asked questions">
          <div className="n-w n-faq">
            <div className="lf n-r">
              <span className="s-tag">
                <i />
                FAQ
              </span>
              <h2 className="n-h2">
                Questions About
                <br />
                <span className="n-mu">Brand Identity.</span>
              </h2>
              <div className="n-c wh">
                <span className="n-avs">
                  <Image src={founderHabibFace} sizes="48px" alt="" style={{ width: "52px", height: "52px" }} />
                </span>
                <p>
                  Still have a question?<small>Ask Habib on a free 30-minute call.</small>
                </p>
                <a href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer" aria-label="Book a free call">
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
            <div className="n-r">
              <div className="n-fq on" data-tc="sq:0">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:0" aria-expanded="true" data-te="sq:0">
                    What is the difference between a logo and a brand identity?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">
                    A logo is one mark. A brand identity is the full system around it: logo versions, colors, type, voice and the rules for using them, so
                    everything you make looks like one company.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    How many logo directions will we see?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">Two to three distinct directions, each shown on real applications, then we refine the one you choose.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    How is the price set?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">
                    Every project has one fixed price, agreed after the first call. It depends on how much you need, from a logo suite to full guidelines and
                    launch files. You see the full price before any work starts.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    Can you refresh our logo instead of starting over?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">Yes. If your logo has recognition worth keeping, we refine it and build the missing system around it.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    Do we own the logo and files?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">Yes. Once the project is paid, the logo, source files and guidelines are yours.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:5">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:5" aria-expanded="false" data-te="sq:5">
                    What do you need from us to start?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:5" data-off="">
                  <div className="qa">
                    A short call, a few brands you like and dislike, and any logo files or materials you already have. We take it from there.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:6">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:6" aria-expanded="false" data-te="sq:6">
                    Can the website launch with the new brand?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:6" data-off="">
                  <div className="qa">Yes. Brand and website projects often run together, so both launch on the same day.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Related services">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Related Services
                </span>
                <h2 className="n-h2">
                  Works Even Better
                  <br />
                  <span className="n-mu">Together.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Brand Identity pairs especially well with Website Design, so your brand and your website launch together.</p>
              </div>
            </div>
            <div className="n-rel">
              <Link className="n-c n-rl n-r" style={{ "--d": "0" } as CSSProperties} href={ROUTES.service.uiUx}>
                <span className="n-fr">
                  <Image src={svcSceneAgg} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-pen-tool" />
                      </svg>
                    </span>
                    <span>Design</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Website Design</h3>
                    <p>Strategic website design &amp; UI/UX.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl n-r" style={{ "--d": "1" } as CSSProperties} href={ROUTES.service.development}>
                <span className="n-fr">
                  <Image src={svcSceneEmpowered} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-code-xml" />
                      </svg>
                    </span>
                    <span>Development</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Website Development</h3>
                    <p>Fast websites your team can edit.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl n-r" style={{ "--d": "2" } as CSSProperties} href={ROUTES.service.seo}>
                <span className="n-fr">
                  <Image src={svcSvcSeoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-search" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Search Engine Optimization</h3>
                    <p>Found on Google by the right customers.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
