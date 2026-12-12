"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { collapseProgress, landingProgress, lerp } from "@/lib/scrollProgress";

type ServiceStoryProps = {
  // The group cards for the dock, rendered on the server, in group order.
  cards: ReactNode[];
  children: ReactNode;
};

const DESIGN_WIDTH = 1280;
// Scroll, in px, over which the dock cards travel down into the diagram.
const LANDING = 420;

// The services story (asked by the client). A dock sticks under the header. As each group scrolls away it
// shrinks and fades towards its slot (--c, --ox on the group) while its card appears there; once all three are
// cards, they travel down into the diagram's left column and hand over to the cards drawn there (--land).
// Everything is measured once per frame and written as CSS variables, so a scroll never re-renders React.
// Without JavaScript, with reduced motion or on a phone, the groups stay open and the diagram shows its own cards.
export function ServiceStory({ cards, children }: ServiceStoryProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    if (!story) return;
    const groups = [...story.querySelectorAll<HTMLElement>(".p-grp")];
    const slots = [...story.querySelectorAll<HTMLElement>(".dk-slot")];
    const docked = [...story.querySelectorAll<HTMLElement>(".dk-card")];
    const fit = story.querySelector<HTMLElement>(".eco-fit");
    const canvas = story.querySelector<HTMLElement>(".eco-cv");
    const landed = [...story.querySelectorAll<HTMLElement>(".eco-gc")];
    const dock = story.querySelector<HTMLElement>(".dk");
    const eco = story.querySelector<HTMLElement>(".eco");
    if (!dock || !fit || !canvas || !eco) return;
    // On a phone the story played to a mostly empty screen: blurred cards fading over a tall gap (asked by the
    // client to fix: "mobile a design break kore"). There the groups stay open and the diagram shows its own cards,
    // as with reduced motion.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 640px)").matches;
    let frame = 0;
    // Once the cards have landed they stay landed while the visitor scrolls back up a little (asked by the
    // client: the diagram vanished as soon as it rose past the middle); the story only rewinds once the
    // diagram has gone below the bottom of the screen.
    let settled = false;

    const measure = () => {
      frame = 0;
      // the diagram is drawn at 1280px wide; scale it to the column (phones stack it instead, in CSS)
      const stacked = getComputedStyle(canvas).position === "static";
      fit.style.setProperty("--eco-k", stacked ? "1" : String(Math.min(1, fit.clientWidth / DESIGN_WIDTH)));
      if (reduce) {
        eco.classList.add("landed");
        return;
      }

      const vh = window.innerHeight;
      const dockBottom = dock.getBoundingClientRect().bottom;
      groups.forEach((group, i) => {
        const box = group.getBoundingClientRect();
        const c = collapseProgress(box.bottom, vh * 0.55, dockBottom + 8);
        const slot = slots[i]?.getBoundingClientRect();
        group.style.setProperty("--c", c.toFixed(4));
        if (slot) group.style.setProperty("--ox", `${slot.left + slot.width / 2 - box.left}px`);
        docked[i]?.style.setProperty("--c", c.toFixed(4));
      });

      // The cards set off only once the last group is a card: the landing runs over the next LANDING px of
      // scroll, measured from where the diagram sits at that moment (the gap below the last group is fixed).
      const top = canvas.getBoundingClientRect().top;
      const last = groups[groups.length - 1]?.getBoundingClientRect().bottom ?? top;
      const start = dockBottom + 8 + (top - last);
      if (settled && top > vh) settled = false;
      let q = landingProgress(top, start, start - LANDING);
      if (q >= 0.999) settled = true;
      if (settled) q = 1;
      // on phones the diagram is stacked full width: the cards cross-fade instead of flying (they would have
      // to grow three times over)
      const hand = stacked ? q : Math.min(1, Math.max(0, (q - 0.94) / 0.06));
      docked.forEach((card, i) => {
        card.style.setProperty("--land", hand.toFixed(3));
        const from = slots[i]?.getBoundingClientRect();
        const to = landed[i]?.getBoundingClientRect();
        if (stacked || !from || !to) {
          card.style.transform = "";
          return;
        }
        const scale = lerp(1, to.width / from.width, q);
        card.style.transform = `translate(${lerp(0, to.left - from.left, q)}px, ${lerp(0, to.top - from.top, q)}px) scale(${scale})`;
      });
      story.style.setProperty("--land", hand.toFixed(3));
      // the tools and the calls wait for the groups (EcoCall and the CSS key on this)
      eco.classList.toggle("landed", hand >= 0.999);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    story.classList.add("live");
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      story.classList.remove("live");
    };
  }, []);

  return (
    <div className="sv-story" ref={root}>
      <div className="dk" aria-hidden="true">
        <div className="dk-row">
          {cards.map((card, i) => (
            <span className="dk-slot" key={i}>
              <span className="dk-card">{card}</span>
            </span>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
