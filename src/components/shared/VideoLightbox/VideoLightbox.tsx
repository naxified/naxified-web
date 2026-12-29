"use client";

import { useEffect, useRef, useState } from "react";
import { vimeoPlayerUrl } from "@/lib/vimeo";

// Video reviews play inside the site, inside their own card (asked by the client): every link to a Vimeo video,
// wherever it is (the Home reel, About, the Reviews banner, the featured review and the camera reviews), turns
// its poster into the video's player, in place, playing at once. A small button over it stops it and brings the
// poster back; starting another video stops the one playing. A text link with no poster of its own plays in the
// card that shows the same video on the page (scrolled into view), and only a video shown nowhere on the page
// opens in a dialog over it. The links stay real links, so a visitor without JavaScript, or one who opens it in a
// new tab on purpose (Ctrl, Cmd or Shift, or the middle button), still reaches the video on Vimeo. A drag that
// the page cancels (the draggable rows) plays nothing.

const PLAYING = "data-video-playing";

// the box the poster fills: the picture's own frame, made a positioning box if it was not one
function posterBox(link: HTMLAnchorElement): HTMLElement | null {
  const poster = link.querySelector("img");
  const box = poster?.parentElement;
  if (!box) return null;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  return box;
}

// The link a video was started from: where the keyboard goes back to when the visitor stops it.
let startedFrom: HTMLElement | null = null;

export function stopInlineVideo() {
  for (const el of document.querySelectorAll(`[${PLAYING}]`)) {
    el.removeAttribute(PLAYING);
    el.querySelector(":scope > .nx-vp")?.remove();
  }
}

// Stopped by the visitor (its button, or Escape): the focus the button held goes back to the link.
function stopByVisitor() {
  const link = startedFrom;
  stopInlineVideo();
  link?.focus({ preventScroll: true });
}

function playInline(box: HTMLElement, src: string, title: string) {
  stopInlineVideo();
  const holder = document.createElement("span");
  holder.className = "nx-vp absolute inset-0 z-30 block overflow-hidden rounded-[inherit] bg-night";
  const frame = document.createElement("iframe");
  frame.src = src;
  frame.title = title;
  frame.allow = "autoplay; fullscreen; picture-in-picture";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.className = "block size-full border-0";
  const stop = document.createElement("button");
  stop.type = "button";
  stop.setAttribute("aria-label", "Stop the video");
  stop.className =
    "absolute top-2.5 right-2.5 z-10 flex size-8 pointer-coarse:size-10 items-center justify-center rounded-full bg-white/90! text-forest! shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow";
  stop.innerHTML =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  stop.addEventListener("click", (event) => {
    // the button sits inside the video's link: it must not follow it
    event.preventDefault();
    event.stopPropagation();
    stopByVisitor();
  });
  holder.append(frame, stop);
  box.setAttribute(PLAYING, "");
  box.append(holder);
  stop.focus({ preventScroll: true });
}

export function VideoLightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [video, setVideo] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const src = vimeoPlayerUrl(link.href);
      if (!src) return;
      event.preventDefault();
      const label = link.getAttribute("aria-label") || link.textContent?.replace(/\s+/g, " ").trim() || "";
      const title = label ? `Video: ${label}` : "Video review";
      // the card itself, or the card on the page that shows the same video
      let box = posterBox(link);
      if (!box) {
        const twin = [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].find(
          (other) => other !== link && other.href === link.href && other.querySelector("img"),
        );
        box = twin ? posterBox(twin) : null;
        twin?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      if (box) {
        playInline(box, src, title);
        startedFrom = link;
        return;
      }
      opener.current = link;
      setVideo({ src, title });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && document.querySelector(`[${PLAYING}]`)) stopByVisitor();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      stopInlineVideo();
    };
  }, []);

  useEffect(() => {
    const box = dialog.current;
    if (!box || !video) return;
    if (!box.open) box.showModal();
    // hold the page still (the smooth scroll stops with it)
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [video]);

  const close = () => {
    dialog.current?.close();
  };

  return (
    <dialog
      ref={dialog}
      className="m-auto w-[min(1100px,calc(100vw-32px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-night/85 backdrop:backdrop-blur-sm"
      aria-label={video?.title ?? "Video review"}
      onClose={() => {
        setVideo(null);
        opener.current?.focus();
      }}
      onClick={(event) => {
        // a click on the backdrop lands on the dialog itself
        if (event.target === event.currentTarget) close();
      }}
    >
      {video && (
        <div className="relative">
          <button
            type="button"
            onClick={close}
            className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white text-forest shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
            aria-label="Close the video"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <div className="aspect-video w-full overflow-hidden rounded-3xl bg-night shadow-2xl">
            <iframe
              src={video.src}
              title={video.title}
              className="size-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
