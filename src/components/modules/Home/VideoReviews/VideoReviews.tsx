import type { VideoReview } from "@/content/home/videoReviews";
import { VideoReviewCarousel } from "./VideoReviewCarousel";

// 4 Video feedback: real clients on camera. On the Mist ground (asked by the client: no dark sections on Home).
type VideoReviewsProps = { reviews: VideoReview[] };

export function VideoReviews({ reviews }: VideoReviewsProps) {
  return (
    <section className="g-vfb" id="video-reviews">
      <VideoReviewCarousel
        heading={
          <div>
            <span className="g-label">
              <i className="g-dia" />
              Video Feedback
            </span>
            <h2 className="g-h2">
              Hear It From The People
              <br />
              <span className="it">We Build For.</span>
            </h2>
          </div>
        }
        intro={<p className="g-p">Real clients on camera, in their own words. Press play to hear what working with Naxified is really like.</p>}
        reviews={reviews}
      />
    </section>
  );
}
