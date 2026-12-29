"use client";

import { useEffect, useRef } from "react";
import { beamPath, groupEntrance, groupShare, hubProgress, spinRate } from "@/lib/automationMotion";
import { easeToward } from "@/lib/scrollProgress";

// How long the orbits take to spin up once the last group is connected (ms).
const SPIN_MS = 3000;

type Card = {
  el: HTMLElement;
  tools: HTMLElement[];
  note: HTMLElement | null;
  beam: SVGGElement | undefined;
  now: number;
  landed: boolean;
  order: number;
  // where the card's beam ends, inside the block: measured on load and resize, never per frame
  end: { x: number; y: number } | null;
};

// Where an element sits inside `root`, from the offsets of the elements between them, so a card's own flight does not
// move it; null when `root` is not one of its offset parents.
function offsetIn(el: HTMLElement, root: HTMLElement): { left: number; top: number } | null {
  let left = 0;
  let top = 0;
  let at: Element | null = el;
  while (at instanceof HTMLElement && at !== root) {
    left += at.offsetLeft;
    top += at.offsetTop;
    at = at.offsetParent;
  }
  return at === root ? { left, top } : null;
}

// The tools section's four group cards brought in with the scroll (asked by the client, after Magic UI's animated
// beam). On a laptop beside the stage (data-fly="scroll" on the block) the cards come in one after another, the ones
// nearest the stage first: for each, a beam is drawn out from the hub to the card's side, the card is pulled out
// from that side, its tools tick in one by one and its note comes last, and the beam fades. They move with the scroll
// and back with it until each has landed (.ld), then stay, until the block has gone below the screen again. The
// orbits hold still until all four are in, then spin up and ease back to their own speed (.tc-up, the hub ringing
// once). It writes how far each card is (--c), each tool (--tk) and the note (--nt); this component draws only the
// beams. Below that width (data-fly="rise") each card simply rises in. Nothing moves with reduced motion; without
// JavaScript the beams are not shown.
export function ToolsArrival({ count }: { count: number }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    const block = svg?.closest<HTMLElement>(".tc");
    const hub = block?.querySelector<HTMLElement>(".tc-hub");
    const stage = block?.querySelector<HTMLElement>(".tc-st");
    if (!svg || !block || !hub || !stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const groups = [...svg.querySelectorAll<SVGGElement>(":scope > g")];
    const ring = svg.querySelector<SVGCircleElement>(".hb");
    const cards: Card[] = [...block.querySelectorAll<HTMLElement>(".tc-gs > .tc-g")].map((el, index) => ({
      el,
      tools: [...el.querySelectorAll<HTMLElement>("li")],
      note: el.querySelector("p"),
      beam: groups[index],
      now: 1,
      landed: true,
      order: index,
      end: null,
    }));
    cards.forEach((card) => card.el.classList.add("ld"));

    // the orbits' turn: held while the cards come in, spun up once they are all in
    let turns: Animation[] = [];
    const setRate = (rate: number) => turns.forEach((animation) => (animation.playbackRate = rate));
    // when the orbits started spinning up: null while the cards are still coming in
    let spinFrom: number | null = null;

    const wide = window.matchMedia("(min-width: 1101px)");
    let frame = 0;
    const land = (card: Card, done: boolean) => {
      if (card.landed === done) return;
      card.landed = done;
      card.el.classList.toggle("ld", done);
    };
    // the cards' places and widths, read together so the frame loop only writes (it read them card by card between
    // its writes, so the browser laid the page out again for every card on every frame)
    const measure = () => {
      for (const card of cards) {
        const home = offsetIn(card.el, block);
        card.end = home ? { x: home.left + card.el.offsetWidth, y: home.top + card.el.offsetHeight / 2 } : null;
      }
      if (block.dataset.fly === "scroll") for (const card of cards) card.el.style.setProperty("--d", `${card.el.offsetWidth}px`);
    };
    const step = (time: number) => {
      frame = 0;
      if (block.dataset.fly !== "scroll") return;
      const box = block.getBoundingClientRect();
      const hubBox = hub.getBoundingClientRect();
      const height = window.innerHeight;
      const from = { x: hubBox.left + hubBox.width / 2 - box.left, y: hubBox.top + hubBox.height / 2 - box.top };
      const progress = hubProgress(hubBox.top + hubBox.height / 2, height);
      const below = box.top > height;
      let moving = false;
      svg.setAttribute("viewBox", `0 0 ${box.width.toFixed(0)} ${box.height.toFixed(0)}`);
      ring?.setAttribute("cx", from.x.toFixed(1));
      ring?.setAttribute("cy", from.y.toFixed(1));
      ring?.setAttribute("r", (hubBox.width / 2).toFixed(1));
      for (const card of cards) {
        if (below) land(card, false);
        const target = card.landed ? 1 : groupShare(progress, card.order, cards.length);
        card.now = easeToward(card.now, target, 0.14);
        if (card.now >= 0.999) land(card, true);
        // still on its way: once a card has caught up with the scroll the loop rests until the next scroll (it ran
        // every frame while the cards waited below, measuring each one: the page heated up and filled memory)
        else if (Math.abs(card.now - target) > 0.0005) moving = true;
        else card.now = target;
        const show = groupEntrance(card.now, card.tools.length);
        card.el.style.setProperty("--c", show.card.toFixed(4));
        card.tools.forEach((tool, index) => tool.style.setProperty("--tk", show.ticks[index]!.toFixed(4)));
        card.note?.style.setProperty("--nt", show.note.toFixed(4));
        // the beam, from the hub to the side the card comes out of
        const to = card.end;
        const [trace, head] = card.beam ? [...card.beam.children] : [];
        if (card.beam && to && trace && head) {
          trace.setAttribute("d", beamPath(from, to));
          head.setAttribute("d", beamPath(from, to));
          card.beam.style.opacity = show.glow.toFixed(3);
          (trace as SVGPathElement).style.strokeDashoffset = (1 - show.beam).toFixed(4);
          (head as SVGPathElement).style.strokeDashoffset = (0.1 - show.beam).toFixed(4);
        }
      }
      // all four in: the orbits spin up, then turn at their own speed; any card out again: they hold
      const all = cards.every((card) => card.landed);
      if (all && spinFrom === null) {
        spinFrom = time;
        block.classList.add("tc-up");
      } else if (!all && spinFrom !== null) {
        spinFrom = null;
        block.classList.remove("tc-up");
      }
      const spinning = spinFrom !== null && time - spinFrom < SPIN_MS;
      setRate(spinFrom === null ? 0 : spinRate(time - spinFrom, 9, SPIN_MS));
      // keep going until every card has caught up with the scroll and the orbits are back to their own speed
      if (moving || spinning) frame = requestAnimationFrame(step);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const rise = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = cards.find((one) => one.el === entry.target);
          if (card) land(card, true);
          entry.target.classList.add("rise");
          rise.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const choose = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      rise.disconnect();
      const height = window.innerHeight;
      turns = stage.getAnimations({ subtree: true }).filter((animation) => (animation as CSSAnimation).animationName === "tcn-turn");
      if (wide.matches) {
        block.dataset.fly = "scroll";
        // the cards nearest the stage first, row by row
        const ranked = [...cards].sort((a, b) => a.el.offsetTop - b.el.offsetTop || b.el.offsetLeft - a.el.offsetLeft);
        ranked.forEach((card, order) => (card.order = order));
        const hubBox = hub.getBoundingClientRect();
        const progress = hubProgress(hubBox.top + hubBox.height / 2, height);
        measure();
        for (const card of cards) {
          // where a card starts: where the scroll has it, so in place if the page opened below the block
          if (card.landed) {
            card.now = groupShare(progress, card.order, cards.length);
            land(card, card.now >= 0.999);
          }
        }
        // already all in: no spin-up, the orbits simply turn
        if (cards.every((card) => card.landed)) spinFrom = Number.NEGATIVE_INFINITY;
        queue();
      } else {
        block.dataset.fly = "rise";
        setRate(1);
        for (const card of cards) {
          // what is already on screen stays; the rest rises in as it comes into view
          if (card.landed && card.el.getBoundingClientRect().top < height * 0.92) continue;
          land(card, false);
          rise.observe(card.el);
        }
      }
    };
    const resize = () => {
      measure();
      queue();
    };
    // the cards can change size without the window doing so (a web font arriving): measure again then too
    const sized = new ResizeObserver(resize);
    sized.observe(block);
    choose();
    // reached with Tab, a card still on its way comes in at once: its filter must not take the focus unseen
    const onFocus = (event: FocusEvent) => {
      if (!cards.some((card) => card.el.contains(event.target as Node))) return;
      cards.forEach((card) => land(card, true));
      queue();
    };
    block.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    wide.addEventListener("change", choose);

    return () => {
      cancelAnimationFrame(frame);
      rise.disconnect();
      sized.disconnect();
      block.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
      wide.removeEventListener("change", choose);
      setRate(1);
      delete block.dataset.fly;
      block.classList.remove("tc-up");
      for (const card of cards) {
        card.el.classList.remove("ld", "rise");
        card.el.style.removeProperty("--c");
        card.el.style.removeProperty("--d");
        card.tools.forEach((tool) => tool.style.removeProperty("--tk"));
        card.note?.style.removeProperty("--nt");
      }
    };
  }, []);

  return (
    <svg ref={root} className="tc-bm" aria-hidden="true" focusable="false">
      {Array.from({ length: count }, (_, index) => (
        <g key={index}>
          <path className="tr" pathLength={1} />
          <path className="hd" pathLength={1} />
        </g>
      ))}
      <circle className="hb" />
    </svg>
  );
}
