import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import videoReviewsV2b from "@/assets/home/video-reviews/v2b.webp";
import { cameraReviewVideo } from "@/content/reviews/reviews";

// 2 The featured review: Dwain William's video beside his words, a repeat client. Both sides animate in once
// in view (RevealOnView; the styles in 03-animation-pass.css).
export function FeaturedReview() {
  return (
    <section className="zsec zpa rx-ft" aria-labelledby="rx-ft-h">
      <div className="zwrap rx-fg">
        <a className="rx-fv" href={cameraReviewVideo("Dwain William")} target="_blank" rel="noopener noreferrer">
          <Image src={videoReviewsV2b} alt="" sizes="(max-width: 1023px) calc(100vw - 48px), 620px" />
          <span className="rx-pl" aria-hidden="true">
            <svg>
              <use href="#i-play-f" />
            </svg>
          </span>
          <span className="sr-only">Watch Dwain William’s video review on Vimeo</span>
        </a>
        <div className="rx-fx">
          <span className="s-tag">
            <i />
            Repeat Client
          </span>
          <h2 className="rx-big" id="rx-ft-h">
            “Best Website Designer <span className="it">In The Land!”</span>
          </h2>
          <p className="rx-fd">
            This is the second website that Habib designed, and he is by far the most talented and professional designer I have ever worked with.
          </p>
          <div className="rx-fw">
            <Image src={avatarsA2} alt="" sizes="48px" />
            <div>
              <b>Dwain William</b>
              <span>Tier 1 Education</span>
            </div>
            <a className="s-link" href={cameraReviewVideo("Dwain William")} target="_blank" rel="noopener noreferrer">
              Watch His Review
              <span className="c">
                <svg className="x" aria-hidden="true">
                  <use href="#i-play" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <RevealOnView items=".rx-fv, .rx-fx" />
    </section>
  );
}
