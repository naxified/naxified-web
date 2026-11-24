"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { fanFrom, nextOnScreen } from "@/lib/automationMotion";
import { arrival, columnLag, easeToward } from "@/lib/scrollProgress";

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
// The cards also come in with the scroll (asked by the client). On a laptop (data-fly="scroll") each card gets how
// far it has arrived (--g, 0 to 1, from its own place in the viewport, the cards further right a little later) and
// where it comes from (--dx, --dy, --rot: the bento fans in like a hand of cards). It follows the scroll softly,
// back too until it lands; then it is marked "ld" and stays, until the bento has gone below the screen again. A
// card's small screen starts only once its card has landed. Below 1024px (data-fly="rise") each card simply rises
// in once it scrolls into view.
export function WorkflowBoard({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = root.current;
    if (!board || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const cards = [...board.querySelectorAll<HTMLElement>(":scope > article")];
    const onScreen = cards.map(() => false);
    const seenNow = cards.map(() => false);
    const landed = cards.map(() => true);
    const flight = cards.map(() => 1);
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

    // How the cards come in: with the scroll on a laptop, a simple rise below. Each card is measured where the
    // bento puts it (its offset in the bento), not where its flight has it now.
    const laptop = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    const home = (card: HTMLElement, box: DOMRect) => {
      const inBoard = card.offsetParent === board;
      return {
        top: box.top + card.offsetTop - (inBoard ? 0 : board.offsetTop),
        left: box.left + card.offsetLeft - (inBoard ? 0 : board.offsetLeft),
      };
    };
    const land = (index: number, done: boolean) => {
      if (landed[index] === done) return;
      landed[index] = done;
      cards[index]!.classList.toggle("ld", done);
      refresh();
    };
    const fly = () => {
      frame = 0;
      if (board.dataset.fly !== "scroll") return;
      const box = board.getBoundingClientRect();
      const height = window.innerHeight;
      const below = box.top > height;
      let moving = false;
      cards.forEach((card, index) => {
        if (below) land(index, false);
        const own = home(card, box);
        const target = landed[index] ? 1 : arrival(own.top, height, columnLag(own.left, box.left, box.width));
        flight[index] = easeToward(flight[index]!, target, 0.14);
        if (flight[index]! >= 0.999) land(index, true);
        else moving = true;
        card.style.setProperty("--g", flight[index]!.toFixed(4));
      });
      // keep easing until every card has caught up with the scroll
      if (moving) frame = requestAnimationFrame(fly);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(fly);
    };
    const rise = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          land(cards.indexOf(entry.target as HTMLElement), true);
          rise.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const choose = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      rise.disconnect();
      const box = board.getBoundingClientRect();
      const height = window.innerHeight;
      if (laptop.matches) {
        board.dataset.fly = "scroll";
        cards.forEach((card, index) => {
          const own = home(card, box);
          const from = fanFrom(own.left + card.offsetWidth / 2, box.left, box.width);
          card.style.setProperty("--dx", `${from.dx.toFixed(1)}px`);
          card.style.setProperty("--dy", `${from.dy.toFixed(1)}px`);
          card.style.setProperty("--rot", `${from.rot.toFixed(2)}deg`);
          // where a card starts: where the scroll has it, so in place if the page opened below it
          if (landed[index]) {
            flight[index] = arrival(own.top, height, columnLag(own.left, box.left, box.width));
            card.style.setProperty("--g", flight[index]!.toFixed(4));
            land(index, flight[index]! >= 0.999);
          }
        });
        queue();
      } else {
        board.dataset.fly = "rise";
        cards.forEach((card, index) => {
          // what is already on screen stays; the rest rises in as it comes into view
          if (landed[index] && card.getBoundingClientRect().top < height * 0.92) return;
          land(index, false);
          rise.observe(card);
        });
      }
    };
    choose();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    laptop.addEventListener("change", choose);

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
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      laptop.removeEventListener("change", choose);
      offs.forEach((off) => off());
      board.removeEventListener("pointerleave", leave);
      board.classList.remove("js");
      delete board.dataset.fly;
      cards.forEach((card) => {
        card.classList.remove("run", "now", "ld");
        for (const name of ["--g", "--dx", "--dy", "--rot"]) card.style.removeProperty(name);
      });
    };
  }, []);

  return (
    <div className={className} ref={root}>
      {children}
    </div>
  );
}
