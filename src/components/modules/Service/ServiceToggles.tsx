"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { glide } from "@/lib/scrollFrame";

// The service pages' toggles, from the design: the questions open one at a time and can all close (group "sq"),
// and the tabbed panels always show one (the other groups). The markup is server-rendered with the first item of
// each group open; each control carries data-tt="group:index", and the parts it switches carry data-tc (the
// "on" class), data-te (aria-expanded or aria-pressed) and data-to (the panel, shown or hidden).
const CLOSABLE = new Set(["sq"]);
const NARROW = "(max-width: 1023px)";
// where the opened card's title lands on a narrow screen: just under the header
const NEXT_TOP = 96;

export function ServiceToggles({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const current = new Map<string, number>();
    const set = (group: string, index: number) => {
      current.set(group, index);
      const of = (el: Element, attr: string) => {
        const [g, i] = (el.getAttribute(attr) ?? "").split(":");
        return g === group ? Number(i) : null;
      };
      box.querySelectorAll("[data-tc]").forEach((el) => {
        const i = of(el, "data-tc");
        if (i !== null) el.classList.toggle("on", i === index);
      });
      box.querySelectorAll("[data-te]").forEach((el) => {
        const i = of(el, "data-te");
        if (i === null) return;
        const attr = el.hasAttribute("aria-pressed") ? "aria-pressed" : "aria-expanded";
        el.setAttribute(attr, String(i === index));
      });
      box.querySelectorAll("[data-to]").forEach((el) => {
        const i = of(el, "data-to");
        if (i !== null) el.toggleAttribute("data-off", i !== index);
      });
    };
    const click = (event: MouseEvent) => {
      const control = (event.target as Element).closest("[data-tt]");
      if (!control || !box.contains(control)) return;
      const [group = "", raw] = (control.getAttribute("data-tt") ?? "").split(":");
      const index = Number(raw);
      const now = current.get(group) ?? 0;
      // Below the laptop layout a card can open under its own tab and close above it (03-responsive.css), which
      // moves the tapped tab; keep it where it was on screen. Phones scroll natively, so an instant scroll does it.
      const own = control.closest("[data-tc]")?.getAttribute("data-tc") === control.getAttribute("data-tt");
      const held = own && window.matchMedia(NARROW).matches ? control.getBoundingClientRect().top : null;
      set(group, CLOSABLE.has(group) && now === index ? -1 : index);
      if (held !== null) {
        const moved = control.getBoundingClientRect().top - held;
        if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" });
      }
      // "Next" sits in the card it closes: the keyboard goes on to the card it opens, and on a narrow screen, where
      // the cards stand under each other, the page does too
      if (control.classList.contains("nx")) {
        const opened = box.querySelector<HTMLElement>(`[data-tc="${group}:${index}"] [data-te="${group}:${index}"]`);
        opened?.focus({ preventScroll: true });
        const top = opened?.getBoundingClientRect().top ?? NEXT_TOP;
        if (window.matchMedia(NARROW).matches) window.scrollBy({ top: top - NEXT_TOP, behavior: glide() });
      }
    };
    box.addEventListener("click", click);
    return () => box.removeEventListener("click", click);
  }, []);

  return (
    <div className="sv-tg" ref={root}>
      {children}
    </div>
  );
}
