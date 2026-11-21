import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";

// 5 What we do: the seven services in their three groups, the tools behind each, and a link to the work.
export function AboutServices() {
  return (
    <section className="ax-sv" id="services">
      <div className="ax-w">
        <div className="ax-hd">
          <div>
            <span className="g-label">
              <i className="g-dia" />
              What We Do
            </span>
            <h2 className="g-h2">
              Seven Services,
              <br />
              <span className="it" data-two="">
                From Brand To Growth.
              </span>
            </h2>
          </div>
          <Link className="btn btn-white" href={ROUTES.services}>
            View All Services
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-right" />
              </svg>
            </span>
          </Link>
        </div>
        <div className="sh">
          <div className="sc">
            <h3>Design</h3>
            <p>How your business looks and how your website works, planned before a line of code is written.</p>
            <ul>
              <li>
                <Link href={ROUTES.service.brand}>
                  <b>Brand Identity Design</b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Logos and brand systems people remember.</em>
                </Link>
              </li>
              <li>
                <Link href={ROUTES.service.uiUx}>
                  <b>Website Design</b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Strategic website design &amp; UI/UX.</em>
                </Link>
              </li>
            </ul>
            <div className="tw">
              <div className="tl" aria-label="Tools">
                <span title="Figma">
                  <Image src={toolsFigma} alt="Figma" />
                </span>
                <span title="Illustrator">
                  <Image src={toolsIllustrator} alt="Illustrator" />
                </span>
                <span title="Photoshop">
                  <Image src={toolsPhotoshop} alt="Photoshop" />
                </span>
                <span title="Claude">
                  <Image src={toolsClaude} alt="Claude" />
                </span>
              </div>
              <p className="nm">Figma · Illustrator · Photoshop · Claude</p>
            </div>
          </div>
          <div className="sc">
            <h3>Development</h3>
            <p>Websites and online stores built on the platform that suits your team, from WordPress to custom Next.js.</p>
            <ul>
              <li>
                <Link href={ROUTES.service.development}>
                  <b>Website Development</b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Fast sites your team can edit.</em>
                </Link>
              </li>
              <li>
                <Link href={ROUTES.service.ecommerce}>
                  <b>E-commerce Development</b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Online stores built to sell.</em>
                </Link>
              </li>
            </ul>
            <div className="tw">
              <div className="tl" aria-label="Tools">
                <span title="WordPress">
                  <Image src={toolsWordpress} alt="WordPress" />
                </span>
                <span title="Webflow">
                  <Image src={toolsWebflow} alt="Webflow" />
                </span>
                <span title="Shopify">
                  <Image src={toolsShopify} alt="Shopify" />
                </span>
                <span title="Framer">
                  <Image src={toolsFramer} alt="Framer" />
                </span>
                <span title="Next.js">
                  <Image src={toolsNextjs} alt="Next.js" />
                </span>
              </div>
              <p className="nm">WordPress · Webflow · Shopify · Framer · Next.js</p>
            </div>
          </div>
          <div className="sc">
            <h3>Growth &amp; Optimization</h3>
            <p>Getting found on Google and in AI answers, then replying to every lead automatically.</p>
            <ul>
              <li>
                <Link href={ROUTES.service.seo}>
                  <b>
                    Search Engine Optimization<small>SEO</small>
                  </b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Found on Google by the right customers.</em>
                </Link>
              </li>
              <li>
                <Link href={ROUTES.service.aeo}>
                  <b>
                    Answer Engine Optimization<small>AEO</small>
                  </b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Show up when people ask ChatGPT or Google AI.</em>
                </Link>
              </li>
              <li>
                <Link href={ROUTES.service.automation}>
                  <b>AI Automation</b>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                  <em>Every lead answered, day and night.</em>
                </Link>
              </li>
            </ul>
            <div className="tw">
              <div className="tl" aria-label="Tools">
                <span title="Google">
                  <Image src={toolsGoogle} alt="Google" />
                </span>
                <span title="ChatGPT">
                  <Image src={toolsOpenai} alt="ChatGPT" />
                </span>
                <span title="Claude">
                  <Image src={toolsClaude} alt="Claude" />
                </span>
                <span title="n8n">
                  <Image src={toolsN8n} alt="n8n" />
                </span>
                <span title="GoHighLevel">
                  <Image src={toolsGohighlevel} alt="GoHighLevel" />
                </span>
              </div>
              <p className="nm">Google · ChatGPT · Claude · n8n · GoHighLevel</p>
            </div>
          </div>
        </div>
        <p className="ind">
          Recent projects include dental clinics, accounting firms, staffing agencies, pet care brands and a travel company.{" "}
          <Link href={ROUTES.projects}>
            See Our Work
            <svg className="ico" aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </Link>
        </p>
      </div>
    </section>
  );
}
