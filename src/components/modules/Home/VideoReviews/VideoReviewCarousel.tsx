"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import type { VideoReview } from "@/content/home/videoReviews";
import { cycle } from "@/lib/cycle";

type VideoReviewCarouselProps = {
  // Label, heading and intro, rendered on the server.
  heading: ReactNode;
  intro: ReactNode;
  reviews: VideoReview[];
};

// How long each card stays before the next one slides in, and how far a drag must go to change card.
const AUTOPLAY_MS = 6000;
const SWIPE_PX = 60;
// Below this a press is a click (the video link still opens); above it, a drag.
const DRAG_PX = 6;

// The arrows sit in the section head and the track below it, so both live in this one client part.
// The track slides by one card per click (CSS class p0..pN) and wraps at the ends.
// It also plays on its own while it is on screen (paused on hover, keyboard focus or a drag, and never
// with reduced motion), and the cards can be dragged with a mouse or swiped on a touch screen.
export function VideoReviewCarousel({ heading, intro, reviews }: VideoReviewCarouselProps) {
  const [position, setPosition] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; dx: number } | null>(null);
  // Moves the visitor makes are announced to screen readers; the autoplay's are not.
  const [announce, setAnnounce] = useState(false);
  const count = reviews.length;
  const move = useCallback(
    (step: number, byVisitor = true) => {
      setAnnounce(byVisitor);
      setPosition((current) => cycle(current, step, count));
    },
    [count],
  );

  // Autoplay. Restarts from zero after every move, so a click or a swipe always gets a full turn.
  useEffect(() => {
    const el = view.current;
    if (!el || hovered || dragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let timer: number | undefined;
    const arm = () => {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !el.matches(":has(:focus-visible)")) timer = window.setTimeout(() => move(1, false), AUTOPLAY_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      arm();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", arm);
    el.addEventListener("focusin", arm);
    el.addEventListener("focusout", arm);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", arm);
      el.removeEventListener("focusin", arm);
      el.removeEventListener("focusout", arm);
    };
  }, [position, hovered, dragging, move]);

  // Drag and swipe. The finger offset goes on the CSS translate property, which stacks on the
  // transform the position classes set, so the track follows the pointer from wherever it is.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, dx: 0 };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    d.dx = event.clientX - d.x;
    if (!dragging && Math.abs(d.dx) > DRAG_PX) {
      setDragging(true);
      view.current?.setPointerCapture(event.pointerId);
    }
    if (track.current) track.current.style.translate = `${d.dx}px 0`;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (track.current) track.current.style.translate = "";
    if (Math.abs(d.dx) <= DRAG_PX) return;
    // A drag is not a click: keep the video link under the pointer from opening.
    view.current?.addEventListener("click", (click) => click.preventDefault(), { capture: true, once: true });
    setDragging(false);
    if (Math.abs(d.dx) > SWIPE_PX) move(d.dx < 0 ? 1 : -1);
  };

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
      <div
        ref={view}
        className={dragging ? "vf-view dragging" : "vf-view"}
        aria-live={announce ? "polite" : "off"}
        onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={track} className={`vf-trk p${position}`}>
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
                  <Image src={review.avatar} alt="" sizes="48px" draggable={false} />
                  <div>
                    <b>{review.name}</b>
                    <span>{review.role}</span>
                  </div>
                </div>
              </div>
              <a
                className={review.landscape ? "vd ls" : "vd"}
                href={review.videoUrl}
                draggable={false}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${review.spokenName ?? review.name}’s video review on Vimeo (opens in a new tab)`}
                style={{ "--z": review.framing.z, "--ox": review.framing.ox, "--oy": review.framing.oy } as CSSProperties}
              >
                <span className="im">
                  <Image src={review.poster} alt="" sizes={review.landscape ? "605px" : "504px"} draggable={false} />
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
