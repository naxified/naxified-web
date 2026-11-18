"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import type { VideoReview } from "@/content/home/videoReviews";
import { cycle } from "@/lib/cycle";

type VideoReviewCarouselProps = {
  // Label, heading and intro, rendered on the server.
  heading: ReactNode;
  intro: ReactNode;
  reviews: VideoReview[];
};

// The arrows sit in the section head and the track below it, so both live in this one client part.
// The track slides by one card per click (CSS class p0..pN) and wraps at the ends.
export function VideoReviewCarousel({ heading, intro, reviews }: VideoReviewCarouselProps) {
  const [position, setPosition] = useState(0);
  const count = reviews.length;
  const move = (step: number) => setPosition((current) => cycle(current, step, count));

  return (
    <>
      <div className="wrap">
        <div className="g-head">
          {heading}
          <div className="side">
            {intro}
            <div className="vf-ar">
              <button type="button" onClick={() => move(-1)} aria-label="Previous video review">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-left" />
                </svg>
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next video review">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-right" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="vf-view" aria-live="polite">
        <div className={`vf-trk p${position}`}>
          {reviews.map((review, i) => (
            <article
              key={review.videoUrl}
              className={["vf", review.landscape && "wide", i < position && "past"].filter(Boolean).join(" ")}
              aria-label={`Video review ${i + 1} of ${count}`}
            >
              <div className="tx">
                <div className="top">
                  <span className="ix">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="qb">
                  <span className="qm" aria-hidden="true">
                    “
                  </span>
                  <blockquote>
                    <p className="pq">
                      {review.quote.before}
                      <em>{review.quote.highlight}</em>
                      {review.quote.after}
                    </p>
                    <p className="sq">{review.detail}</p>
                  </blockquote>
                </div>
                <div className="who">
                  <Image src={review.avatar} alt="" sizes="48px" />
                  <div>
                    <b>{review.name}</b>
                    <span>{review.role}</span>
                  </div>
                </div>
              </div>
              <a
                className={review.landscape ? "vd ls" : "vd"}
                href={review.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${review.spokenName ?? review.name}’s video review on Vimeo (opens in a new tab)`}
                style={{ "--z": review.framing.z, "--ox": review.framing.ox, "--oy": review.framing.oy } as CSSProperties}
              >
                <span className="im">
                  <Image src={review.poster} alt="" sizes={review.landscape ? "605px" : "504px"} />
                </span>
                <span className="bp" aria-hidden="true">
                  <svg>
                    <use href="#i-play-f" />
                  </svg>
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
