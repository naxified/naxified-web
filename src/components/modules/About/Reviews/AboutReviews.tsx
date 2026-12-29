import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { HOME_VIDEO_REVIEWS } from "@/content/home/videoReviews";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersKorstone from "@/assets/home/reviewers/korstone.webp";
import reviewersLoucoghlan from "@/assets/home/reviewers/loucoghlan.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";

// 8 Client reviews: the featured video review and seven written ones in three columns, each column's last card
// stretching so the three end level (asked by the client). The rating and the reviews come in as they scroll into
// view, column by column (asked by the client).
// The featured review is Cindy Placid's, the same video as on Home.
const CINDY_VIDEO = HOME_VIDEO_REVIEWS.find((review) => review.name === "Cindy Placid")?.videoUrl ?? "";

export function AboutReviews() {
  return (
    <section className="xa-rv" id="reviews">
      <div className="ax-w">
        <div className="hd">
          <div>
            <span className="xa-lb">
              <i className="g-dia" />
              Client Reviews
            </span>
            <h2 className="xa-h2">
              In Our Clients&apos;
              <br />
              <span className="xa-it">Own Words.</span>
            </h2>
          </div>
          <div className="sm">
            <div className="rs">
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
            </div>
            <div className="tx">
              <span className="av" aria-hidden="true">
                <Image sizes="44px" src={reviewersKorstone} alt="" />
                <Image sizes="44px" src={reviewersRcsmit09} alt="" />
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
              </span>
              <span>
                <b>130+ five-star reviews</b>
                <em>From clients in six countries since 2020</em>
              </span>
            </div>
          </div>
        </div>
        <div className="wl">
          <div className="cl">
            <figure className="c ft hz au ondark">
              <span className="hz-fx" aria-hidden="true">
                <span className="beam">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="gr" />
                <span className="ln" />
              </span>
              <div className="tp">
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
              </div>
              <blockquote>
                “He really, really, really <span className="xa-it">nailed what I wanted</span> on my website. Habib is very reliable. He communicates with you
                at every turn.”
              </blockquote>
              <figcaption>
                <Image sizes="40px" src={avatarsA5} alt="" />
                <span>
                  <b>Cindy Placid</b>
                  <em>Rise To Prosperity · Client For 3 Years</em>
                </span>
              </figcaption>
              <a
                className="vd"
                href={CINDY_VIDEO}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch Cindy Placid's video review on Vimeo (opens in a new tab)"
              >
                <span className="c2">
                  <svg className="" aria-hidden="true">
                    <use href="#i-play-f" />
                  </svg>
                </span>
                Watch Her Review<em>2:17</em>
              </a>
            </figure>
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer
                I have ever worked with.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersDwaynedwilliams} alt="" />
                <span>
                  <b>dwaynedwilliams</b>
                  <em>Repeat Client</em>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="cl">
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail … His
                proactive communication … and punctuality in delivery are unparalleled.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersRcsmit09} alt="" />
                <span>
                  <b>rcsmit09</b>
                </span>
              </figcaption>
            </figure>
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>“I was completely floored and blown away with what he came up with.”</blockquote>
              <figcaption>
                <Image sizes="40px" src={avatarsA1} alt="" />
                <span>
                  <b>Christopher Yearian</b>
                  <em>Mortgage Loan Officer, Georgia</em>
                </span>
              </figcaption>
            </figure>
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “Really like the design provided, it’s exactly what I was looking for. … The site is exactly what I was looking for design-wise and quite
                functional! Would certainly work with him again.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersKorstone} alt="" />
                <span>
                  <b>korstone</b>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="cl">
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersAhmedKhalaf} alt="" />
                <span>
                  <b>Ahmed Khalaf</b>
                  <em>Repeat Client</em>
                </span>
              </figcaption>
            </figure>
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                Naxified.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersLoucoghlan} alt="" />
                <span>
                  <b>loucoghlan</b>
                </span>
              </figcaption>
            </figure>
            <figure className="c">
              <div className="tp">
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
                <b>5.0</b>
              </div>
              <blockquote>
                “Habib has been amazing!!! Highly recommend his services. … Thank you for listening to my requirements … Cannot wait to work with you again.”
              </blockquote>
              <figcaption>
                <Image sizes="44px" src={reviewersAnamariasavin} alt="" />
                <span>
                  <b>anamariasavin</b>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
      <RevealOnView items=".sm, .wl .c" margin="-8%" />
    </section>
  );
}
