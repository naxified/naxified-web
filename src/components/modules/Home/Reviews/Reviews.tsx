import type { CSSProperties } from "react";
import Image from "next/image";
import { DragMarquee } from "@/components/shared/DragMarquee/DragMarquee";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersKorstone from "@/assets/home/reviewers/korstone.webp";
import reviewersLoucoghlan from "@/assets/home/reviewers/loucoghlan.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";

// 5d Client reviews (light): two rows of written reviews moving in opposite directions. Each row repeats its
// reviews (--k sets in all, the extra sets hidden from screen readers) so it stays full on screens up to
// 2560px wide: one set of the second row is only 1530px.
export function Reviews() {
  return (
    <section className="g-rvw" id="reviews">
      <div className="wrap">
        <div className="rv-hd">
          <span className="g-label">
            <i className="g-dia" />
            Client Reviews
          </span>
          <h2 className="g-h2">
            What Clients Say
            <br />
            <span className="it">After Launch.</span>
          </h2>
          <div className="rv-sum">
            <span className="fc" aria-hidden="true">
              <Image sizes="44px" src={reviewersKorstone} alt="" />
              <Image sizes="44px" src={reviewersRcsmit09} alt="" />
              <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
              <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
              <Image sizes="44px" src={reviewersAnamariasavin} alt="" />
            </span>{" "}
            <span className="tx">
              <span className="l1">
                <span className="g-stars" role="img" aria-label="Five stars">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                130+ Five-Star Reviews
              </span>
              <span className="sm">From clients in the USA, UK, Canada, Australia, Ireland and UAE</span>
            </span>
          </div>
        </div>
      </div>
      <div className="rv-rows">
        <DragMarquee className="rv-row l" style={{ "--k": "3" } as CSSProperties}>
          <div className="trk">
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail and beyond
                what you’d expect! His proactive communication, lightning-fast response, and punctuality in delivery are unparalleled.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersRcsmit09} alt="" />
                <b>rcsmit09</b>
              </figcaption>
            </figure>
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking for
                design-wise and quite functional! Would certainly work with him again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersKorstone} alt="" />
                <b>korstone</b>
              </figcaption>
            </figure>
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
              </blockquote>
              <div className="tg">
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
                <b>Ahmed Khalaf</b>
              </figcaption>
            </figure>
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib has been amazing!!! Highly recommend his services. Habib, thank you for listening to my requirements … I am forever grateful for your
                help. Cannot wait to work with you again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAnamariasavin} alt="" />
                <b>anamariasavin</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail and beyond
                what you’d expect! His proactive communication, lightning-fast response, and punctuality in delivery are unparalleled.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersRcsmit09} alt="" />
                <b>rcsmit09</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking for
                design-wise and quite functional! Would certainly work with him again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersKorstone} alt="" />
                <b>korstone</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
              </blockquote>
              <div className="tg">
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
                <b>Ahmed Khalaf</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib has been amazing!!! Highly recommend his services. Habib, thank you for listening to my requirements … I am forever grateful for your
                help. Cannot wait to work with you again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAnamariasavin} alt="" />
                <b>anamariasavin</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail and beyond
                what you’d expect! His proactive communication, lightning-fast response, and punctuality in delivery are unparalleled.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersRcsmit09} alt="" />
                <b>rcsmit09</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking for
                design-wise and quite functional! Would certainly work with him again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersKorstone} alt="" />
                <b>korstone</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
              </blockquote>
              <div className="tg">
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
                <b>Ahmed Khalaf</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib has been amazing!!! Highly recommend his services. Habib, thank you for listening to my requirements … I am forever grateful for your
                help. Cannot wait to work with you again.”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersAnamariasavin} alt="" />
                <b>anamariasavin</b>
              </figcaption>
            </figure>
          </div>
        </DragMarquee>
        <DragMarquee className="rv-row r" style={{ "--k": "4" } as CSSProperties}>
          <div className="trk">
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer
                I have ever worked with. … You won’t be disappointed!”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <b>dwaynedwilliams</b>
              </figcaption>
            </figure>
            <figure className="rv-c sh">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>“Great Service. Will use again. Highly recommend.”</blockquote>
              <figcaption>
                <span className="mono" aria-hidden="true">
                  C
                </span>
                <b>Corinthus01</b>
              </figcaption>
            </figure>
            <figure className="rv-c">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars" role="img" aria-label="Five stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                Naxified.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersLoucoghlan} alt="" />
                <b>loucoghlan</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer
                I have ever worked with. … You won’t be disappointed!”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <b>dwaynedwilliams</b>
              </figcaption>
            </figure>
            <figure className="rv-c sh" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>“Great Service. Will use again. Highly recommend.”</blockquote>
              <figcaption>
                <span className="mono" aria-hidden="true">
                  C
                </span>
                <b>Corinthus01</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                Naxified.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersLoucoghlan} alt="" />
                <b>loucoghlan</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer
                I have ever worked with. … You won’t be disappointed!”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <b>dwaynedwilliams</b>
              </figcaption>
            </figure>
            <figure className="rv-c sh" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>“Great Service. Will use again. Highly recommend.”</blockquote>
              <figcaption>
                <span className="mono" aria-hidden="true">
                  C
                </span>
                <b>Corinthus01</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                Naxified.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersLoucoghlan} alt="" />
                <b>loucoghlan</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer
                I have ever worked with. … You won’t be disappointed!”
              </blockquote>
              <div className="tg">
                <span>Website Design</span>
                <span>Repeat Client</span>
              </div>
              <figcaption>
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <b>dwaynedwilliams</b>
              </figcaption>
            </figure>
            <figure className="rv-c sh" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>“Great Service. Will use again. Highly recommend.”</blockquote>
              <figcaption>
                <span className="mono" aria-hidden="true">
                  C
                </span>
                <b>Corinthus01</b>
              </figcaption>
            </figure>
            <figure className="rv-c" aria-hidden="true">
              <div className="tp">
                <span className="rt">
                  <b>5.0</b>
                  <span className="g-stars">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-star-f" />
                    </svg>
                  </span>
                </span>
                <svg className="qm" aria-hidden="true">
                  <use href="#i-quote" />
                </svg>
              </div>
              <blockquote>
                “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                Naxified.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersLoucoghlan} alt="" />
                <b>loucoghlan</b>
              </figcaption>
            </figure>
          </div>
        </DragMarquee>
      </div>
    </section>
  );
}
