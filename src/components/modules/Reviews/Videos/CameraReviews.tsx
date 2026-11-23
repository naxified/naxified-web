import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { CAMERA_REVIEWS } from "@/content/reviews/reviews";

const pad = (n: number) => String(n).padStart(2, "0");

// 3 Seven clients on camera, on the dark ground: each card a video still, the client's words and who they are,
// opening the video on Vimeo. The first card is the wide one. Each card animates in once in view (RevealOnView;
// the styles in 03-animation-pass.css).
export function CameraReviews() {
  return (
    <section className="p-dk hz s-hz dkx rx-vw" id="videos" aria-labelledby="rx-vw-h">
      <span className="hz-fx" aria-hidden="true">
        <span className="gr" />
      </span>
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag dk">
              <i />
              Video Reviews
            </span>
            <h2 className="s-h2" id="rx-vw-h">
              Seven Clients,
              <span className="it" data-two="">
                On Camera.
              </span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">No scripts and no actors. Real clients, in their own words, talking about what it was like to work with us.</p>
          </div>
        </div>
        <div className="rx-vg">
          {CAMERA_REVIEWS.map((review, i) => (
            <a key={review.name} className={i === 0 ? "rx-vc rx-vcb" : "rx-vc"} href={review.videoUrl} target="_blank" rel="noopener noreferrer">
              <span className="rx-vm">
                <Image
                  src={review.poster}
                  alt=""
                  sizes={i === 0 ? "(max-width: 1023px) 100vw, 620px" : "(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 300px"}
                />
                <span className="rx-pl" aria-hidden="true">
                  <svg>
                    <use href="#i-play-f" />
                  </svg>
                </span>
              </span>
              <span className="rx-vt">
                <span className="rx-vh">
                  <span className="rx-no">{pad(i + 1)}</span>
                </span>{" "}
                <span className="rx-qi" aria-hidden="true">
                  <svg>
                    <use href="#i-quote" />
                  </svg>
                </span>{" "}
                <span className="rx-vq">{review.quote}</span> <span className="rx-vd">{review.detail}</span>{" "}
                <span className="rx-vf">
                  <Image src={review.avatar} alt="" sizes="40px" />
                  <span className="rx-vp">
                    <b>{review.name}</b>
                    <em>{review.role}</em>
                  </span>
                </span>
              </span>
              <span className="sr-only">
                {" "}
                {review.name}&apos;s video review on Vimeo, {review.length} (opens in a new tab)
              </span>
            </a>
          ))}
        </div>
      </div>
      <RevealOnView items=".rx-vc" />
    </section>
  );
}
