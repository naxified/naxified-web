"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { stopInlineVideo } from "@/components/shared/VideoLightbox/VideoLightbox";
import type { VideoReview } from "@/content/home/videoReviews";
import { cycle } from "@/lib/cycle";
import { isClickFromDrag, isDrag, swipeStep } from "@/lib/drag";
import { oneWayStack, pileOffset, scrollDrift, stackAmount } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";

type VideoReviewCarouselProps = {
  // Label, heading and intro, rendered on the server.
  heading: ReactNode;
  intro: ReactNode;
  reviews: VideoReview[];
};

// How long each card stays before the next one slides in.
const AUTOPLAY_MS = 6000;

// The arrows sit in the section head and the track below it, so both live in this one client part.
// The track slides by one card per click (CSS class p0..pN) and wraps at the ends.
// The cards stay laid out as a row: the pile that spread out with the scroll is off (client request, 14 Dec); the
// pile code is kept so it can come back by passing the scroll amount again.
// It also plays on its own while it is on screen (paused on hover, keyboard focus, a drag or a video playing in
// one of its cards, and never with reduced motion), and the cards can be dragged with a mouse or swiped on a touch screen.
// The scroll pile is off (client request, 14 Dec: "aie section er scroll animation bad daw").
const NO_PILE = true;
// How far the row drifts either way of its place as the section crosses the screen (px).
const DRIFT = 140;

export function VideoReviewCarousel({ heading, intro, reviews }: VideoReviewCarouselProps) {
  const [position, setPosition] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; dx: number } | null>(null);
  // When the last drag ended, so the click it fires does not open the card under the pointer.
  const dragEnded = useRef<number | null>(null);
  // Whether the pile has opened into the row; it stays open while the visitor scrolls back up (oneWayStack).
  const opened = useRef(false);
  // Moves the visitor makes are announced to screen readers; the autoplay's are not.
  const [announce, setAnnounce] = useState(false);
  const count = reviews.length;
  const move = useCallback(
    (step: number, byVisitor = true) => {
      setAnnounce(byVisitor);
      // a video never plays on in a card that has left the screen
      stopInlineVideo();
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
      if (visible && !document.hidden && !el.matches(":has(:focus-visible, [data-video-playing])"))
        // while the cards are still piled up, wait for them to spread before moving on
        timer = window.setTimeout(() => (el.dataset.piled === "true" ? arm() : move(1, false)), AUTOPLAY_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      arm();
    });
    observer.observe(el);
    // a review that starts playing in its card holds the row still; once it is stopped, the row moves on again
    const playing = new MutationObserver(arm);
    playing.observe(el, { subtree: true, attributes: true, attributeFilter: ["data-video-playing"] });
    document.addEventListener("visibilitychange", arm);
    el.addEventListener("focusin", arm);
    el.addEventListener("focusout", arm);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      playing.disconnect();
      document.removeEventListener("visibilitychange", arm);
      el.removeEventListener("focusin", arm);
      el.removeEventListener("focusout", arm);
    };
  }, [position, hovered, dragging, move]);

  // The pile. --s on the track's box is how piled the cards are (1 one pile, 0 the row); each card from the
  // current one on gets the way back to the current card (--dx) and its place in the pile (--dy, --sc,
  // --hide). The CSS mixes them by --s. Written straight to the elements once per frame, no re-render.
  useEffect(() => {
    const el = view.current;
    const trk = track.current;
    if (!el || !trk) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...trk.children] as HTMLElement[];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      const stack = oneWayStack(reduce || NO_PILE ? 0 : stackAmount(top, window.innerHeight), opened.current, top, window.innerHeight);
      opened.current = stack.opened;
      const s = stack.amount;
      el.style.setProperty("--s", s.toFixed(4));
      el.dataset.piled = String(s > 0.01);
      const home = cards[position]?.offsetLeft ?? 0;
      cards.forEach((card, i) => {
        const k = i - position;
        const pile = pileOffset(k);
        card.style.setProperty("--dx", k < 0 ? "0px" : `${home - card.offsetLeft}px`);
        card.style.setProperty("--dy", k < 0 ? "0px" : `${pile.dy}px`);
        card.style.setProperty("--sc", k < 0 ? "1" : String(pile.scale));
        card.style.setProperty("--dim", k < 0 ? "0" : String(pile.dim));
        card.style.setProperty("--hide", k >= 0 && pile.hidden ? "1" : "0");
        card.style.zIndex = String(cards.length - Math.abs(k));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // The row drifts with the scroll instead (client request, 14 Dec, like the running rows): a scroll down carries it
    // left, a scroll up right, and it sits as drawn when the section is in the middle of the screen.
    const drift = () => {
      const box = el.getBoundingClientRect();
      // not on phones and tablets, where the row is swiped (asked by the client, 15 Dec)
      const sx = reduce || window.matchMedia("(max-width: 1023px)").matches ? 0 : scrollDrift(box.top, box.height, window.innerHeight, DRIFT);
      return () => trk.style.setProperty("--sx", `${sx.toFixed(1)}px`);
    };
    measure();
    drift()();
    const offScroll = NO_PILE ? onScrollFrame(drift) : onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [position]);

  // Drag and swipe. The finger offset (--dx) goes on the CSS translate property with the scroll drift (--sx),
  // which stacks on the transform the position classes set, so the track follows the pointer from wherever it is.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, dx: 0 };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    d.dx = event.clientX - d.x;
    if (!dragging && isDrag(d.dx)) {
      setDragging(true);
      view.current?.setPointerCapture(event.pointerId);
    }
    track.current?.style.setProperty("--dx", `${d.dx}px`);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    track.current?.style.removeProperty("--dx");
    if (!isDrag(d.dx)) return;
    // A drag is not a click: the click a mouse fires right after it must not open the video under the pointer. A
    // finger's swipe fires no click, so only a click this soon after counts (a listener waiting for "the next click"
    // swallowed the visitor's next real tap on a video: review, 21 Dec).
    dragEnded.current = performance.now();
    setDragging(false);
    const step = swipeStep(d.dx);
    if (step) move(step);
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
        onClickCapture={(event) => {
          if (!isClickFromDrag(dragEnded.current, performance.now())) return;
          dragEnded.current = null;
          event.preventDefault();
        }}
      >
        <div ref={track} className={`vf-trk p${position}`}>
          {reviews.map((review, i) => (
            <article
              key={review.videoUrl}
              className={["vf", review.landscape && "wide", i < position && "past"].filter(Boolean).join(" ")}
              aria-label={`Video review ${i + 1} of ${count}`}
              onFocus={(event) => {
                // reached with Tab, a card outside the row's window is brought into it (the browser used to push the
                // whole section sideways to show it)
                if (i === position || !event.target.matches(":focus-visible")) return;
                stopInlineVideo();
                setPosition(i);
              }}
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
