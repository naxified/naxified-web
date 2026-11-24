"use client";

import { useEffect, useRef, useState } from "react";
import { vimeoPlayerUrl } from "@/lib/vimeo";

// Video reviews play inside the site (asked by the client) instead of taking the visitor to Vimeo. Every link to a
// Vimeo video page, wherever it is on the site (the Home reel, About, the Reviews banner, the featured review and
// the camera reviews), opens its player here, in a dialog over the page: Escape, the close button or a click
// outside it closes it, and the page under it holds still meanwhile. The links themselves stay real links, so a
// visitor without JavaScript, or one who opens it in a new tab on purpose (Ctrl, Cmd or Shift, or the middle
// button), still reaches the video on Vimeo. A drag that the page cancels (the draggable rows) opens nothing.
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
      opener.current = link;
      const label = link.getAttribute("aria-label") || link.textContent?.replace(/\s+/g, " ").trim() || "";
      setVideo({ src, title: label ? `Video: ${label}` : "Video review" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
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
