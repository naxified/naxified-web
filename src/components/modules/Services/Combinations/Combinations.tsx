import Link from "next/link";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { contactFor } from "@/lib/contactLink";

// 3 Combine them: the three combinations clients ask for most, each card with its own small moving picture
// (a launch track, rows of brand deliverables, a business with its three outcomes in orbit).
export function Combinations() {
  return (
    <section className="zsec zmi">
      {/* the three cards arrive piled behind the last one and spread into the row on scroll */}
      <ScrollPile list=".p-fcards" item=".p-fc" anchor="last" peek={{ x: 44, y: 34 }} />
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag">
              <i />
              Combine Them
            </span>
            <h2 className="s-h2">
              Most Projects Use<span className="it">More Than One.</span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">
              These are the three combinations clients ask for most. Every scope is written for you, with a fixed quote before work starts.
            </p>
          </div>
        </div>
        <div className="p-fcards">
          <article className="p-fc qx dkx">
            <div className="qv qv1 qtk" aria-hidden="true">
              <div className="qtr">
                <div className="qn">
                  <span className="qc">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-compass" />
                    </svg>
                  </span>
                  <b>Strategy</b>
                </div>
                <div className="qn">
                  <span className="qc">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-pen-tool" />
                    </svg>
                  </span>
                  <b>Design</b>
                </div>
                <div className="qn">
                  <span className="qc">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-code-xml" />
                    </svg>
                  </span>
                  <b>Develop</b>
                </div>
                <div className="qn">
                  <span className="qc">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-search" />
                    </svg>
                  </span>
                  <b>SEO</b>
                </div>
                <div className="qn go">
                  <span className="qc">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-rocket" />
                    </svg>
                  </span>
                  <b>Launch</b>
                </div>
              </div>
            </div>
            <div className="qb">
              <h3>Launch A New Website</h3>
              <p>Strategy, design and development in one project, with SEO foundations in place before launch.</p>
              <div className="p-chips">
                <span className="s-chip">UI/UX Design</span>
                <span className="s-chip">Development</span>
                <span className="s-chip">SEO Setup</span>
              </div>
              <div className="qft">
                <Link href={contactFor("design", "development")}>
                  Ask About This{" "}
                  <svg className="x" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
                <span>01</span>
              </div>
            </div>
          </article>
          <article className="p-fc qx qmi">
            <div className="qv qv2" aria-hidden="true">
              <div className="r r1">
                <div>
                  <span>Logo Suite</span>
                  <span>Color System</span>
                  <span>Typography</span>
                  <span>Brand Voice</span>
                  <span>Brand Guidelines</span>
                  <span>Logo Suite</span>
                  <span>Color System</span>
                  <span>Typography</span>
                  <span>Brand Voice</span>
                  <span>Brand Guidelines</span>
                </div>
              </div>
              <div className="r r2">
                <div>
                  <span>Graphic Elements</span>
                  <span className="hi">
                    <i />
                    New Website
                  </span>
                  <span>Service Pages</span>
                  <span>Social Kit</span>
                  <span>Graphic Elements</span>
                  <span className="hi">
                    <i />
                    New Website
                  </span>
                  <span>Service Pages</span>
                  <span>Social Kit</span>
                </div>
              </div>
              <div className="r r3">
                <div>
                  <span>Business Cards</span>
                  <span>Email Signature</span>
                  <span>Launch Files</span>
                  <span>Homepage</span>
                  <span>Business Cards</span>
                  <span>Email Signature</span>
                  <span>Launch Files</span>
                  <span>Homepage</span>
                </div>
              </div>
            </div>
            <div className="qb">
              <h3>Rebrand And Relaunch</h3>
              <p>A new identity and a website that carries it, so everything changes at once and looks consistent from day one.</p>
              <div className="p-chips">
                <span className="s-chip">Brand Identity</span>
                <span className="s-chip">UI/UX Design</span>
                <span className="s-chip">Development</span>
              </div>
              <div className="qft">
                <Link href={contactFor("brand", "design", "development")}>
                  Ask About This{" "}
                  <svg className="x" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
                <span>02</span>
              </div>
            </div>
          </article>
          <article className="p-fc qx qgl">
            <div className="qv qv3 qob" aria-hidden="true">
              <span className="rg g1" />
              <span className="rg g2" />
              <span className="rg g3" />
              <span className="qcn">
                <i />
                Your Business
              </span>
              <span className="qo o1">
                <span className="qc">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-search" />
                  </svg>
                </span>
                Found On Google
              </span>
              <span className="qo o2">
                <span className="qc">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-message-circle" />
                  </svg>
                </span>
                Named In AI Answers
              </span>
              <span className="qo o3">
                <span className="qc">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-inbox" />
                  </svg>
                </span>
                Every Inquiry Answered
              </span>
            </div>
            <div className="qb">
              <h3>Grow What You Have</h3>
              <p>More of the right visitors from Google and AI answers, and every inquiry answered within minutes.</p>
              <div className="p-chips">
                <span className="s-chip">SEO</span>
                <span className="s-chip">AEO</span>
                <span className="s-chip">AI Automation</span>
              </div>
              <div className="qft">
                <Link href={contactFor("seo", "automation")}>
                  Ask About This{" "}
                  <svg className="x" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
                <span>03</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
