"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { bandOpacity, pinProgress, screenOpacity, stagePosition, stageProgressFor } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";

type WorkStagePinProps = { children: ReactNode };

// The scroll part of the Selected Work stage. The pin is tall and the stage inside it sticky, so the
// stage holds still while the page scrolls through it. Progress through the pin becomes --p (0 at the first
// project, n-1 at the last): the CSS rolls the project list up and swings the screens round their wheel.
// Each screen fades in near its turn (--io), and the text is bright in the middle band of the stage and
// fades above and below it (--o). Styles are written straight to the elements, once per frame, so a scroll
// never re-renders React. Below the laptop layout the stage stands as a list instead (10-additions.css): no pin,
// so nothing to follow, and a tap on a screen opens its own project.
const STILL = "(max-width: 1023px)";

export function WorkStagePin({ children }: WorkStagePinProps) {
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pin.current;
    const stage = root?.querySelector<HTMLElement>(".nw-stage");
    if (!root || !stage) return;
    const cards = [...root.querySelectorAll<HTMLElement>(".nw-card")];
    const texts = [...root.querySelectorAll<HTMLElement>(".nw-fx")];
    if (!cards.length) return;
    const still = window.matchMedia(STILL);
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (still.matches) return;
      const p = stagePosition(pinProgress(root.getBoundingClientRect().top, root.offsetHeight, stage.offsetHeight), cards.length);
      root.style.setProperty("--p", p.toFixed(4));
      cards.forEach((card, i) => card.style.setProperty("--io", screenOpacity(p, i).toFixed(3)));
      const box = stage.getBoundingClientRect();
      texts.forEach((text) => {
        const r = text.getBoundingClientRect();
        text.style.setProperty("--o", bandOpacity((r.top + r.height / 2 - box.top) / box.height).toFixed(3));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    // A click on the screen in view opens its case study (client request): the screens are decoration, hidden from
    // screen readers, so the click is handed to the project's own link in the list beside them.
    const links = [...root.querySelectorAll<HTMLAnchorElement>(".nw-go")];
    const open = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (still.matches) {
        const card = (event.target as Element).closest<HTMLElement>(".nw-card");
        if (card) links[cards.indexOf(card)]?.click();
        return;
      }
      const io = (i: number) => Number.parseFloat(cards[i]?.style.getPropertyValue("--io") ?? "0") || 0;
      const lit = document
        .elementsFromPoint(event.clientX, event.clientY)
        .map((el) => cards.indexOf(el as HTMLElement))
        .filter((i) => i >= 0)
        .sort((a, b) => io(b) - io(a))[0];
      if (lit === undefined || io(lit) < 0.5) return;
      links[lit]?.click();
    };
    const screens = root.querySelector<HTMLElement>(".nw-r");
    // The stage holds still, so a link reached with Tab may not be the project in front: the page goes to its place.
    const onFocus = (event: FocusEvent) => {
      const index = links.indexOf(event.target as HTMLAnchorElement);
      if (index < 0 || still.matches || !links[index]?.matches(":focus-visible")) return;
      const travel = root.offsetHeight - stage.offsetHeight;
      window.scrollTo(0, window.scrollY + root.getBoundingClientRect().top + stageProgressFor(index, cards.length) * travel);
    };

    measure();
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    screens?.addEventListener("click", open);
    root.addEventListener("focusin", onFocus);
    return () => {
      offScroll();
      root.removeEventListener("focusin", onFocus);
      screens?.removeEventListener("click", open);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="nw-pin" ref={pin}>
      {children}
    </div>
  );
}
