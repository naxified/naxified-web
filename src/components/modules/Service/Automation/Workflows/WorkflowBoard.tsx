"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { nextOnScreen } from "@/lib/automationMotion";

// How long the board waits before it starts running the workflows one by one, and how long a card runs when it has
// no data-ms of its own (ms).
const FIRST_MS = 3400;
const RUN_MS = 3800;

// The workflows bento's moving part (asked by the client, after Magic UI's border beam and Aceternity's card
// spotlight): it marks the board "js", so the CSS holds every small screen on its first frame, and each card "run"
// as it comes into view, which plays its workflow once. Then the workflows keep running one at a time: the card
// running is marked "now" (a light runs round its border) and its screen plays again, the next card on screen
// after it. Pointing at a card runs that one instead and holds the round until the pointer leaves the board; the
// light under the pointer follows it (--mx / --my). With reduced motion none of this runs and every screen shows
// its workflow done; without JavaScript too. The cards themselves stay server-rendered.
//
// The cards rise in as they come into view, one after another (the scroll-driven fan was dropped on 15 Dec, client).
export function WorkflowBoard({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = root.current;
    if (!board || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const cards = [...board.querySelectorAll<HTMLElement>(":scope > article")];
    const onScreen = cards.map(() => false);
    const seenNow = cards.map(() => false);
    const landed = cards.map(() => true);
    board.classList.add("js");
    cards.forEach((card) => card.classList.add("ld"));

    let current = -1;
    let timer = 0;
    let holding = false;

    const replay = (card: HTMLElement) => {
      card.classList.add("run");
      for (const animation of card.querySelector(".aw-demo")?.getAnimations({ subtree: true }) ?? []) {
        animation.currentTime = 0;
        animation.play();
      }
    };
    const mark = (index: number) => {
      current = index;
      cards.forEach((card, at) => card.classList.toggle("now", at === index));
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = 0;
      if (holding || !onScreen.some(Boolean)) return;
      const wait = current < 0 ? FIRST_MS : Number(cards[current]?.dataset.ms) || RUN_MS;
      timer = window.setTimeout(advance, wait);
    };
    const advance = () => {
      const next = nextOnScreen(current, onScreen);
      if (next < 0) return;
      mark(next);
      replay(cards[next]!);
      schedule();
    };

    // a card takes part once it is on screen and has landed: the first time, its workflow plays from the start
    const refresh = () => {
      cards.forEach((card, index) => {
        onScreen[index] = seenNow[index]! && landed[index]!;
        if (onScreen[index]) card.classList.add("run");
      });
      if (!onScreen.some(Boolean)) {
        window.clearTimeout(timer);
        timer = 0;
      } else if (!timer) schedule();
    };
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) seenNow[cards.indexOf(entry.target as HTMLElement)] = entry.isIntersecting;
        refresh();
      },
      { threshold: 0.45 },
    );
    cards.forEach((card) => seen.observe(card));

    // How the cards come in: each one rises in as it comes into view, one after another (client, 15 Dec: the hand of
    // cards that fanned in with the scroll felt cheap and heavy). What is already on screen stays.
    board.dataset.fly = "rise";
    const land = (index: number, done: boolean) => {
      if (landed[index] === done) return;
      landed[index] = done;
      cards[index]!.classList.toggle("ld", done);
      refresh();
    };
    const rise = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, k) => {
            const index = cards.indexOf(entry.target as HTMLElement);
            cards[index]!.style.setProperty("--rd", `${k * 70}ms`);
            land(index, true);
            rise.unobserve(entry.target);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const height = window.innerHeight;
    cards.forEach((card, index) => {
      if (card.getBoundingClientRect().top < height * 0.92) return;
      land(index, false);
      rise.observe(card);
    });

    const offs = cards.map((card, index) => {
      const enter = () => {
        if (!landed[index]) return;
        holding = true;
        window.clearTimeout(timer);
        timer = 0;
        if (current !== index) {
          mark(index);
          replay(card);
        }
      };
      const move = (event: PointerEvent) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(event.clientX - box.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(event.clientY - box.top).toFixed(0)}px`);
      };
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointermove", move);
      return () => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointermove", move);
      };
    });
    const leave = () => {
      holding = false;
      schedule();
    };
    board.addEventListener("pointerleave", leave);

    return () => {
      seen.disconnect();
      rise.disconnect();
      window.clearTimeout(timer);
      offs.forEach((off) => off());
      board.removeEventListener("pointerleave", leave);
      board.classList.remove("js");
      delete board.dataset.fly;
      cards.forEach((card) => {
        card.classList.remove("run", "now", "ld");
        card.style.removeProperty("--rd");
      });
    };
  }, []);

  return (
    <div className={className} ref={root}>
      {children}
    </div>
  );
}
