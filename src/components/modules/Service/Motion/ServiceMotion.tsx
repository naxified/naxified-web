"use client";

import { useEffect } from "react";
import { countValue } from "@/lib/countUp";

// The blocks every service page shares that play once seen (asked by the client). Each is armed (data-a2="wait",
// so the CSS can hold its parts back) and set playing (data-a2="on") as its top comes a little way up the screen.
const PARTS = [".n-rv", ".n-faq"].join(",");
// How far above the bottom of the screen a block must reach, and how long the review count runs (ms).
const MARGIN = "-10%";
const COUNT_MS = 1600;

// Counts the reviews card's figure (the digits before its "+") up from 0 to the figure in the HTML, which is where it
// always lands, so search engines and visitors without JavaScript read the real number.
function countUp(block: HTMLElement) {
  const text = block.querySelector(".n-num")?.firstChild;
  if (!text || text.nodeType !== Node.TEXT_NODE) return () => {};
  const value = Number(text.textContent);
  if (!Number.isFinite(value)) return () => {};
  const start = performance.now();
  let frame = 0;
  const step = (now: number) => {
    const progress = (now - start) / COUNT_MS;
    text.textContent = String(countValue(0, value, progress));
    frame = progress < 1 ? requestAnimationFrame(step) : 0;
  };
  text.textContent = "0";
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    text.textContent = String(value);
  };
}

// Arms the shared blocks of a service page and plays each once, as it scrolls into view. A block already on screen
// when the page loads, or one the page has jumped past, simply shows. With reduced motion, or without JavaScript,
// nothing is armed and every block stands as drawn.
export function ServiceMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const blocks = [...document.querySelectorAll<HTMLElement>(`main :is(${PARTS})`)].filter(
      (block) => block.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const stops: Array<() => void> = [];
    const play = (block: HTMLElement) => {
      if (block.dataset.a2 !== "wait") return;
      block.dataset.a2 = "on";
      observer.unobserve(block);
      if (block.matches(".n-rv")) stops.push(countUp(block));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) play(entry.target as HTMLElement);
      },
      { rootMargin: `0px 0px ${MARGIN} 0px` },
    );
    for (const block of blocks) {
      block.dataset.a2 = "wait";
      observer.observe(block);
    }

    // A catch-up for what a fast scroll or a jump carried past; a few times a second is plenty, and only the blocks
    // still waiting are measured (it used to measure every block on every scrolled frame).
    let timer = 0;
    const catchUp = () => {
      timer = 0;
      for (const block of blocks) if (block.dataset.a2 === "wait" && block.getBoundingClientRect().bottom < 0) play(block);
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(catchUp, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      stops.forEach((stop) => stop());
      blocks.forEach((block) => delete block.dataset.a2);
    };
  }, []);

  return null;
}
