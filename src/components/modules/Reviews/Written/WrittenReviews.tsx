import Image from "next/image";
import Link from "next/link";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import flagsAe from "@/assets/flags/ae.svg";
import flagsAu from "@/assets/flags/au.svg";
import flagsCa from "@/assets/flags/ca.svg";
import flagsGb from "@/assets/flags/gb.svg";
import flagsIe from "@/assets/flags/ie.svg";
import flagsUs from "@/assets/flags/us.svg";
import { WRITTEN_COLUMNS, type WrittenReview } from "@/content/reviews/reviews";
import { ROUTES } from "@/lib/routes";

function Stars() {
  return (
    <span className="rx-st" role="img" aria-label="Five stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true">
          <use href="#i-star-f" />
        </svg>
      ))}
    </span>
  );
}

function Review({ review }: { review: WrittenReview }) {
  return (
    <figure className="rx-w">
      <div className="rx-wt">
        <span className="rx-r">
          <b>5.0</b>
          <Stars />
        </span>
        <svg className="rx-qm" aria-hidden="true">
          <use href="#i-quote" />
        </svg>
      </div>
      <blockquote>{review.quote}</blockquote>
      {review.tag && <span className="s-chip">{review.tag}</span>}
      <figcaption>
        {review.photo ? (
          <Image src={review.photo} alt="" sizes="44px" />
        ) : (
          <span className="rx-ini" aria-hidden="true">
            {review.name.charAt(0).toUpperCase()}
          </span>
        )}
        <b>{review.name}</b>
        <span>Written Review</span>
      </figcaption>
    </figure>
  );
}

// 4 Written reviews, word for word, in three columns: the overall rating heads the first, the call to start a
// project closes the second. (The artboard's note asking for links to the review profiles is left out until
// those links exist.) Each card animates in once in view (RevealOnView; the styles in 03-animation-pass.css).
export function WrittenReviews() {
  const [first = [], second = [], third = []] = WRITTEN_COLUMNS;
  return (
    <section className="zsec zmi rx-wr" aria-labelledby="rx-wr-h">
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag">
              <i />
              Written Reviews
            </span>
            <h2 className="s-h2" id="rx-wr-h">
              Word For Word,
              <span className="it" data-two="">
                From Real Clients.
              </span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">Usernames appear exactly as clients left them on the platforms where they reviewed us.</p>
          </div>
        </div>
        <div className="rx-wg">
          <div className="rx-col">
            <div className="rx-sum dkx hz">
              <span className="hz-fx" aria-hidden="true">
                <span className="gr" />
              </span>
              <span className="s-k">Overall Rating</span>
              <b>5.0</b>
              <Stars />
              <p>
                <strong>130+</strong> five-star reviews since 2020, from clients in the USA, UK, Canada, Australia, Ireland and UAE.
              </p>
              <span className="rx-flags">
                {[flagsUs, flagsGb, flagsCa, flagsAu, flagsIe, flagsAe].map((flag, i) => (
                  <Image key={i} src={flag} alt="" />
                ))}
              </span>
            </div>
            {first.map((review) => (
              <Review key={review.name} review={review} />
            ))}
          </div>
          <div className="rx-col">
            {second.map((review) => (
              <Review key={review.name} review={review} />
            ))}
            <div className="rx-nx">
              <svg className="rx-nxi" aria-hidden="true">
                <use href="#i-send" />
              </svg>
              <h3>
                Start Your <span className="it">Project.</span>
              </h3>
              <p>Tell us what you’re building. Habib reads every message and replies with honest advice and clear next steps.</p>
              <Link prefetch={false} className="btn btn-forest btn-sm" href={ROUTES.contact}>
                Start A Project
                <span className="ic">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          <div className="rx-col">
            {third.map((review) => (
              <Review key={review.name} review={review} />
            ))}
          </div>
        </div>
      </div>
      <RevealOnView items=".rx-sum, .rx-w, .rx-nx" />
    </section>
  );
}
