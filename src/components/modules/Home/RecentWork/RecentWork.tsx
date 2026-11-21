import { Fragment } from "react";
import Image from "next/image";
import { DragMarquee } from "@/components/shared/DragMarquee/DragMarquee";
import Link from "next/link";
import { HOME_TOOLS } from "@/content/home/tools";
import { ROUTES } from "@/lib/routes";
import workAggM from "@/assets/home/work/agg-m.webp";
import workArpinT from "@/assets/home/work/arpin-t.webp";
import workCaninesM from "@/assets/home/work/canines-m.webp";
import workCaymanT from "@/assets/home/work/cayman-t.webp";
import workCohenaT from "@/assets/home/work/cohena-t.webp";
import workCulturefitM from "@/assets/home/work/culturefit-m.webp";
import workEmpoweredM from "@/assets/home/work/empowered-m.webp";
import workFluffyM from "@/assets/home/work/fluffy-m.webp";
import workGpaM from "@/assets/home/work/gpa-m.webp";
import workGraceT from "@/assets/home/work/grace-t.webp";
import workNobleM from "@/assets/home/work/noble-m.webp";
import workPetbeautyM from "@/assets/home/work/petbeauty-m.webp";
import workPetsloungeT from "@/assets/home/work/petslounge-t.webp";
import workPrestigeT from "@/assets/home/work/prestige-t.webp";
import workScrubbyT from "@/assets/home/work/scrubby-t.webp";
import workSsusaT from "@/assets/home/work/ssusa-t.webp";
import workWarrenT from "@/assets/home/work/warren-t.webp";
import workZeifmansM from "@/assets/home/work/zeifmans-m.webp";

// 5b2 Recent work marquee (light): services row, device row, platforms row
export function RecentWork() {
  return (
    <section className="g-rw" id="recent-work">
      <div className="wrap">
        <div className="g-head">
          <div>
            <span className="g-label">
              <i className="g-dia" />
              Recent Work
            </span>
            <h2 className="g-h2">
              Websites That Work
              <br />
              <span className="it">On Every Screen.</span>
            </h2>
          </div>
          <div className="side">
            <p className="g-p">A rolling look at sites we have recently designed and built, shown on the screens your customers actually use.</p>
            <Link className="btn btn-forest" href={ROUTES.projects}>
              View All Projects
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-right" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="rw-rows">
        <DragMarquee className="rw-kw l" aria-hidden="true">
          <div className="trk">
            <span className="k">Website Design</span>
            <i className="d" />
            <span className="k it">UI/UX Design</span>
            <i className="d" />
            <span className="k">Web Development</span>
            <i className="d" />
            <span className="k it">Landing Pages</span>
            <i className="d" />
            <span className="k">Brand Identity</span>
            <i className="d" />
            <span className="k it">SEO</span>
            <i className="d" />
            <span className="k">AI Automation</span>
            <i className="d" />
            <span className="k it">Design Systems</span>
            <i className="d" />
            <span className="k">Website Design</span>
            <i className="d" />
            <span className="k it">UI/UX Design</span>
            <i className="d" />
            <span className="k">Web Development</span>
            <i className="d" />
            <span className="k it">Landing Pages</span>
            <i className="d" />
            <span className="k">Brand Identity</span>
            <i className="d" />
            <span className="k it">SEO</span>
            <i className="d" />
            <span className="k">AI Automation</span>
            <i className="d" />
            <span className="k it">Design Systems</span>
            <i className="d" />
            <span className="k">Website Design</span>
            <i className="d" />
            <span className="k it">UI/UX Design</span>
            <i className="d" />
            <span className="k">Web Development</span>
            <i className="d" />
            <span className="k it">Landing Pages</span>
            <i className="d" />
            <span className="k">Brand Identity</span>
            <i className="d" />
            <span className="k it">SEO</span>
            <i className="d" />
            <span className="k">AI Automation</span>
            <i className="d" />
            <span className="k it">Design Systems</span>
            <i className="d" />
            <span className="k">Website Design</span>
            <i className="d" />
            <span className="k it">UI/UX Design</span>
            <i className="d" />
            <span className="k">Web Development</span>
            <i className="d" />
            <span className="k it">Landing Pages</span>
            <i className="d" />
            <span className="k">Brand Identity</span>
            <i className="d" />
            <span className="k it">SEO</span>
            <i className="d" />
            <span className="k">AI Automation</span>
            <i className="d" />
            <span className="k it">Design Systems</span>
            <i className="d" />
          </div>
        </DragMarquee>
        <DragMarquee className="rw-dv">
          <div className="trk">
            <div className="rw-d tab" role="img" aria-label="Cayman Exquisite Excursions website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(49,81,95)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workCaymanT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="AGG Legal Staffing website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workAggM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Warren Averett website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb dk" style={{ background: "rgb(233,241,244)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workWarrenT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Fluffy Puppy Mobile Salon website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workFluffyM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Prestige Staffing website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(29,45,75)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workPrestigeT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Cleaning Canines website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workCaninesM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Grace Dental website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(36,55,56)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workGraceT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="CultureFit Talent Partners website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workCulturefitM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Cohen &amp; Co website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(14,31,39)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workCohenaT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Empowered Staffing website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workEmpoweredM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Scrubby Dubby Doo website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(11,38,68)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workScrubbyT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="GPA LLP website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workGpaM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Staffing Service USA website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(25,34,42)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workSsusaT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Noble Smile website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workNobleM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Dr. Arpin Khostegyan DDS website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb dk" style={{ background: "rgb(255,255,255)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workArpinT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Pet Beauty Mobile website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workPetbeautyM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" role="img" aria-label="Pets Lounge website on an iPad">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(27,16,22)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workPetsloungeT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" role="img" aria-label="Zeifmans website on an iPhone">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workZeifmansM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(49,81,95)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workCaymanT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workAggM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb dk" style={{ background: "rgb(233,241,244)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workWarrenT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workFluffyM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(29,45,75)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workPrestigeT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workCaninesM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(36,55,56)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workGraceT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workCulturefitM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(14,31,39)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workCohenaT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workEmpoweredM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(11,38,68)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workScrubbyT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workGpaM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi lt" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(25,34,42)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workSsusaT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workNobleM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb dk" style={{ background: "rgb(255,255,255)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workArpinT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workPetbeautyM} alt="" />
                    <span className="sb lt">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
            <div className="rw-d tab" aria-hidden="true">
              <span className="ti">
                <span className="bz">
                  <span className="sc">
                    <span className="sb lt" style={{ background: "rgb(27,16,22)" }}>
                      <span className="l">
                        <b>9:41</b>
                        <span>Fri 6 Nov</span>
                      </span>
                      <span className="r">
                        <svg className="wf" viewBox="9.6 0 10 8" aria-hidden="true">
                          <path
                            d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                          <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        </svg>
                        <b>100%</b>
                        <svg className="bt" viewBox="0 0 15 8" aria-hidden="true">
                          <rect x=".5" y="1.4" width="12.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                          <rect x="1.7" y="2.6" width="10" height="3.2" rx="1" fill="currentColor" />
                          <rect x="13.5" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                        </svg>
                      </span>
                    </span>
                    <Image sizes="580px" src={workPetsloungeT} alt="" />
                  </span>
                </span>
                <i className="cam" />
              </span>
            </div>
            <div className="rw-d ph" aria-hidden="true">
              <span className="ti">
                <i className="k1" />
                <i className="k2" />
                <i className="k3" />
                <i className="k4" />
                <span className="bz">
                  <span className="sc">
                    <Image sizes="189px" src={workZeifmansM} alt="" />
                    <span className="sb dk">
                      <b>9:41</b>
                      <svg className="ic" viewBox="0 0 35 8" aria-hidden="true">
                        <rect x="0" y="5.4" width="1.7" height="2.4" rx=".5" fill="currentColor" />
                        <rect x="2.4" y="4.2" width="1.7" height="3.6" rx=".5" fill="currentColor" />
                        <rect x="4.8" y="2.8" width="1.7" height="5" rx=".5" fill="currentColor" />
                        <rect x="7.2" y="1.3" width="1.7" height="6.5" rx=".5" fill="currentColor" />
                        <path
                          d="M10.36 3.46A6 6 0 0 1 18.84 3.46M11.91 5.01A3.8 3.8 0 0 1 17.29 5.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <circle cx="14.6" cy="6.9" r="1" fill="currentColor" />
                        <rect x="21.9" y="1.4" width="11.4" height="5.6" rx="1.8" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth=".9" />
                        <rect x="23.1" y="2.6" width="9" height="3.2" rx="1" fill="currentColor" />
                        <rect x="33.9" y="3.3" width="1" height="1.8" rx=".5" fill="currentColor" fillOpacity=".45" />
                      </svg>
                    </span>
                    <i className="di">
                      <i />
                    </i>
                    <i className="hi dk" />
                  </span>
                </span>
              </span>
            </div>
          </div>
        </DragMarquee>
        {/* The tools row: the list twice over, so the marquee loops on the second copy (rwR moves -50% to 0). */}
        <DragMarquee className="rw-kw r tools" aria-hidden="true">
          <div className="trk">
            {[0, 1].map((copy) =>
              HOME_TOOLS.map((tool, i) => (
                <Fragment key={`${copy}-${tool.name}`}>
                  <span className={i % 2 ? "k it" : "k"}>
                    <Image className="tl-ic" src={tool.logo} alt="" width={26} height={26} draggable={false} />
                    {tool.name}
                  </span>
                  <i className="d" />
                </Fragment>
              )),
            )}
          </div>
        </DragMarquee>
      </div>
    </section>
  );
}
