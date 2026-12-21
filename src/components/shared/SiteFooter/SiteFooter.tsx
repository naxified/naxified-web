import Image from "next/image";
import Link from "next/link";
import { Roll } from "@/components/shared/Roll/Roll";
import { ROUTES } from "@/lib/routes";
import brandNaxifiedHorizontalReversed from "@/assets/brand/naxified-horizontal-reversed.svg";
import { PROJECT_FOLDERS } from "@/content/projects/projects";
import { SITE } from "@/content/site";

const WORDMARK_ROWS = ["base", "bloom", "sheen"] as const;
// "LLC" in Plus Jakarta Sans SemiBold, as the canvas sets it, converted to outlines so the page needs no extra font.
const LLC_PATH =
  "M530.11 100V26.39H541.77V89.63H573.58V100ZM583.36 100V26.39H595.02V89.63H626.83V100ZM668.92 101.19Q661.12 101.19 654.45 98.32Q647.78 95.46 642.89 90.37Q638 85.28 635.23 78.36Q632.46 71.45 632.46 63.15Q632.46 54.95 635.18 47.98Q637.9 41.02 642.84 35.93Q647.78 30.84 654.4 28.02Q661.02 25.21 668.92 25.21Q676.73 25.21 682.9 27.88Q689.08 30.54 693.33 34.84Q697.57 39.14 699.45 44.18L688.98 49.12Q686.61 43.19 681.42 39.48Q676.23 35.78 668.92 35.78Q661.61 35.78 655.98 39.24Q650.35 42.7 647.23 48.82Q644.12 54.95 644.12 63.15Q644.12 71.35 647.23 77.52Q650.35 83.7 655.98 87.11Q661.61 90.52 668.92 90.52Q676.23 90.52 681.42 86.86Q686.61 83.2 688.98 77.28L699.45 82.22Q697.57 87.16 693.33 91.5Q689.08 95.85 682.9 98.52Q676.73 101.19 668.92 101.19Z";
const WORDMARK_PATH =
  "M470.41 101.2Q462.61 101.2 456.46 97.45Q450.31 93.7 446.76 87.3Q443.21 80.9 443.21 72.9Q443.21 64.9 446.81 58.5Q450.41 52.1 456.51 48.4Q462.61 44.7 470.31 44.7Q476.81 44.7 481.81 47.3Q485.47 49.21 488.01 52.18V24.3H499.21V100H488.51V93.08Q485.9 96.55 481.81 98.6Q476.61 101.2 470.41 101.2ZM409.71 101.2Q401.61 101.2 395.36 97.45Q389.11 93.7 385.61 87.25Q382.11 80.8 382.11 72.8Q382.11 64.6 385.66 58.3Q389.21 52 395.21 48.35Q401.21 44.7 408.81 44.7Q414.91 44.7 419.71 46.8Q424.51 48.9 427.81 52.55Q431.11 56.2 432.86 60.9Q434.61 65.6 434.61 70.9Q434.61 72.2 434.51 73.6Q434.41 75 434.11 76.2H393.85Q394.05 79.68 395.46 82.5Q397.51 86.6 401.26 88.9Q405.01 91.2 409.81 91.2Q414.71 91.2 418.16 89Q421.61 86.8 423.61 83.3L432.81 87.8Q431.21 91.6 427.86 94.65Q424.51 97.7 419.86 99.45Q415.21 101.2 409.71 101.2ZM203.01 101.2Q197.51 101.2 193.36 99.25Q189.21 97.3 186.91 93.85Q184.61 90.4 184.61 85.7Q184.61 81.3 186.56 77.8Q188.51 74.3 192.61 71.9Q196.71 69.5 202.91 68.5L220.11 65.66V63.6Q220.11 59.6 217.16 57.05Q214.21 54.5 209.31 54.5Q204.81 54.5 201.46 56.85Q198.11 59.2 196.51 62.9L187.11 58.2Q188.61 54.2 192.01 51.15Q195.41 48.1 199.96 46.4Q204.51 44.7 209.61 44.7Q216.01 44.7 220.96 47.1Q225.91 49.5 228.66 53.75Q231.41 58 231.41 63.6V100H220.61V93.73Q219.45 95.07 218.06 96.2Q215.11 98.6 211.36 99.9Q207.61 101.2 203.01 101.2ZM128.41 100V45.9H139.21V52.45Q141.14 49.26 144.31 47.35Q148.71 44.7 154.51 44.7Q160.51 44.7 165.11 47.3Q169.71 49.9 172.31 54.5Q174.91 59.1 174.91 65.1V100H163.71V68.1Q163.71 64 162.21 61.15Q160.71 58.3 157.96 56.75Q155.21 55.2 151.71 55.2Q148.21 55.2 145.46 56.75Q142.71 58.3 141.21 61.2Q139.71 64.1 139.71 68.1V100ZM238.91 100 257.81 72.9 238.91 45.9H252.21L264.51 63.83L276.81 45.9H290.11L271.11 72.9L290.01 100H276.71L264.5 81.88L252.21 100ZM327.21 100V56.1H317.21V45.9H327.21V43.1Q327.21 37 329.71 32.85Q332.21 28.7 336.66 26.5Q341.11 24.3 346.91 24.3Q348.01 24.3 349.41 24.45Q350.81 24.6 351.71 24.8V34.6Q350.91 34.4 349.91 34.35Q348.91 34.3 348.31 34.3Q343.81 34.3 341.11 36.35Q338.41 38.4 338.41 43.1V45.9H350.81V56.1H338.41V100ZM471.51 90.7Q476.21 90.7 479.96 88.4Q483.71 86.1 485.86 82.05Q488.01 78 488.01 72.9Q488.01 67.8 485.86 63.8Q483.71 59.8 479.96 57.5Q476.21 55.2 471.51 55.2Q466.81 55.2 463.01 57.5Q459.21 59.8 457.11 63.8Q455.01 67.8 455.01 72.9Q455.01 78 457.11 82.05Q459.21 86.1 462.96 88.4Q466.71 90.7 471.51 90.7ZM297.01 100V45.9H308.31V100ZM360.01 100V45.9H371.31V100ZM220.11 74.58 205.11 77.2Q200.61 78 198.51 80.05Q196.41 82.1 196.41 85.3Q196.41 88.4 198.76 90.35Q201.11 92.3 204.81 92.3Q209.41 92.3 212.86 90.3Q216.31 88.3 218.21 84.95Q220.11 81.6 220.11 77.5ZM394.12 67.2H422.68Q422.59 64.71 421.66 62.55Q420.01 58.7 416.66 56.45Q413.31 54.2 408.81 54.2Q404.31 54.2 400.81 56.45Q397.31 58.7 395.41 62.85Q394.51 64.83 394.12 67.2ZM360.01 38.5V25.5H371.31V38.5Z";

export function SiteFooter() {
  return (
    <footer className="g-foot ondark hz big">
      <span className="hz-fx" aria-hidden="true">
        <span className="beam">
          <i />
          <i />
          <i />
        </span>
        <span className="floor" />
        <span className="gr" />
        <span className="ln" />
      </span>
      <div className="gl" />
      <div className="wrap">
        <div className="top">
          <div className="bd">
            <Image src={brandNaxifiedHorizontalReversed} alt="Naxified" />
            <p>We design and build the brands, websites and growth systems that help businesses stand out, win trust and grow.</p>
          </div>
          <nav className="soc" aria-label="Naxified on social media">
            <a href={SITE.social.linkedin} aria-label="Naxified on LinkedIn" target="_blank" rel="noopener">
              <svg className="ico" aria-hidden="true">
                <use href="#si-linkedin" />
              </svg>
            </a>
            <a href={SITE.social.instagram} aria-label="Naxified on Instagram" target="_blank" rel="noopener">
              <svg className="ico" aria-hidden="true">
                <use href="#si-instagram" />
              </svg>
            </a>
            <a href={SITE.social.facebook} aria-label="Naxified on Facebook" target="_blank" rel="noopener">
              <svg className="ico" aria-hidden="true">
                <use href="#si-facebook" />
              </svg>
            </a>
            <a href={SITE.social.dribbble} aria-label="Naxified on Dribbble" target="_blank" rel="noopener">
              <svg className="ico" aria-hidden="true">
                <use href="#si-dribbble" />
              </svg>
            </a>
            <a href="#" aria-label="Naxified on Behance">
              <svg className="ico" aria-hidden="true">
                <use href="#si-behance" />
              </svg>
            </a>
          </nav>
        </div>
        <nav className="lk" aria-label="Footer">
          <div>
            <h6 role="heading" aria-level={2}>
              Explore
            </h6>
            <ul>
              <li>
                <Link prefetch={false} href={ROUTES.home}>
                  <Roll>Home</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.services}>
                  <Roll>Our Services</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.projects}>
                  <Roll>Projects</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.reviews}>
                  <Roll>Reviews</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.about}>
                  <Roll>About Us</Roll>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h6 role="heading" aria-level={2}>
              Design
            </h6>
            <ul>
              <li>
                <Link prefetch={false} href={ROUTES.service.brand}>
                  <Roll>Brand Identity Design</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.service.uiUx}>
                  <Roll>Website UI/UX Design</Roll>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h6 role="heading" aria-level={2}>
              Development
            </h6>
            <ul>
              <li>
                <Link prefetch={false} href={ROUTES.service.development}>
                  <Roll>Website Development</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.service.ecommerce}>
                  <Roll>E-commerce Development</Roll>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h6 role="heading" aria-level={2}>
              Growth &amp; Optimization
            </h6>
            <ul>
              <li>
                <Link prefetch={false} href={ROUTES.service.seo}>
                  <Roll>SEO &amp; AEO</Roll>
                </Link>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.service.automation}>
                  <Roll>AI Automation</Roll>
                </Link>
              </li>
            </ul>
          </div>
          {/* the industries of our projects (asked by the client): each opens its folder on the projects page */}
          <div>
            <h6 role="heading" aria-level={2}>
              Industry
            </h6>
            <ul>
              {PROJECT_FOLDERS.map((f) => (
                <li key={f.id}>
                  <Link prefetch={false} href={`${ROUTES.projects}?industry=${f.id}`}>
                    <Roll>{f.industry}</Roll>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h6 role="heading" aria-level={2}>
              Company
            </h6>
            <ul>
              <li>
                <Link prefetch={false} href={ROUTES.partners}>
                  <Roll>Partnership</Roll>
                </Link>
              </li>
              <li>
                <a href={SITE.links.bookCall} target="_blank" rel="noopener">
                  <Roll>Book A Call</Roll>
                </a>
              </li>
              <li>
                <Link prefetch={false} href={ROUTES.contact}>
                  <Roll>Contact</Roll>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className="legal">
          <span>© 2026 Naxified LLC. All Rights Reserved.</span>
          <span>
            <Link prefetch={false} href={ROUTES.privacy}>
              <Roll>Privacy Policy</Roll>
            </Link>
            <Link prefetch={false} href={ROUTES.terms}>
              <Roll>Terms Of Use</Roll>
            </Link>
          </span>
        </div>
      </div>
      {/* The wordmark is a thin dim outline; every 4 seconds a band of mint light sweeps across it from right to
          left: a blurred bloom under a sharp bright line (the same outline drawn twice more, masked). */}
      <div className="wm nxw" aria-hidden="true">
        {WORDMARK_ROWS.map((row) => (
          <svg key={row} className={`nxw-row ${row}`} viewBox="127 21 576 82" role="presentation">
            <path d={WORDMARK_PATH} />
            <path className="dot" d="M302.66 22.69 307.86 31.7 302.66 40.7 297.46 31.7 302.66 22.69Z" />
            <path d={LLC_PATH} />
          </svg>
        ))}
      </div>
    </footer>
  );
}
