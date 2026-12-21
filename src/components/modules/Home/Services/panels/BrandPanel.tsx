import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import brandOgCoffee from "@/assets/home/services/brand/og-coffee.webp";
import brandOgCups from "@/assets/home/services/brand/og-cups.webp";
import brandOgMenu from "@/assets/home/services/brand/og-menu.webp";
import brandOgSign from "@/assets/home/services/brand/og-sign.webp";
import brandOgTote from "@/assets/home/services/brand/og-tote.webp";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";

// Services tab: Brand Identity Design.
export function BrandPanel() {
  return (
    <div className="sv-pane">
      <div className="sv-show">
        <div className="sv-col">
          <div>
            <Image sizes="307px" src={brandOgSign} alt="Olive + Gourmando wordmark on a dark sign" />
          </div>
          <div>
            <Image sizes="233px" src={brandOgCoffee} alt="Coffee bag packaging" />
          </div>
          <div>
            <Image sizes="233px" src={brandOgCups} alt="Branded coffee cups" />
          </div>
          <div>
            <Image sizes="233px" src={brandOgTote} alt="Branded tote bag" />
          </div>
          <div>
            <Image sizes="233px" src={brandOgMenu} alt="Printed menu" />
          </div>
        </div>
        <span className="sv-tag dk">
          <svg aria-hidden="true">
            <use href="#i-file-text" />
          </svg>
          Reference Project: Olive + Gourmando by Caserne
        </span>
        <div className="sv-card">
          <svg className="edge" viewBox="0 0 522 80" aria-hidden="true">
            <path d="M420 0 C452 0 466 50 498 50 H522" />
          </svg>
          <i className="edge-m" aria-hidden="true" />
          <svg className="edge-r" viewBox="0 0 22 30" aria-hidden="true">
            <path d="M0 0 A22 22 0 0 1 22 22 V30" />
          </svg>
          <Link prefetch={false} className="go" href={ROUTES.service.brand} aria-label="Explore Brand Identity Design">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </Link>
          <div>
            <span className="num" aria-hidden="true">
              03
            </span>
            <h3 className="g-h3">
              One Look, <span className="it">Everywhere You Show Up.</span>
            </h3>
            <p className="g-p">
              Logo, colors, type and voice designed together, with clear guidelines, so your website, social posts and print always look like the same business.
            </p>
          </div>
          <div>
            <h4>What&apos;s Included</h4>
            <ul>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Brand strategy and positioning
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Logo and visual identity
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Brand guidelines
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Digital and print applications
              </li>
            </ul>
          </div>
          <div className="g-tools">
            <span className="lb">Tools</span>
            <span className="g-tool">
              <Image src={toolsIllustrator} alt="" />
              Illustrator
            </span>
            <span className="g-tool">
              <Image src={toolsFigma} alt="" />
              Figma
            </span>
            <span className="g-tool">
              <Image src={toolsPhotoshop} alt="" />
              Photoshop
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
