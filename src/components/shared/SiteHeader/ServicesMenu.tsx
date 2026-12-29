"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type PointerEventHandler,
  type Ref,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_NAV } from "@/content/navigation";
import { SITE } from "@/content/site";
import { headsFor, type Point } from "@/lib/menuAim";
import { ROUTES } from "@/lib/routes";
import { ServiceObject } from "./ServiceObject";

export type ServicesMenuProps = {
  ref: Ref<HTMLDivElement>;
  open: boolean;
  // under the scrolled (fixed) header
  fixed: boolean;
  onClose: () => void;
  onPointerEnter: PointerEventHandler;
  onPointerLeave: PointerEventHandler;
};

const SERVICES = SERVICE_NAV.flatMap((group) => group.links);
const CLIPS = SERVICES.map((service) => service.clip);
// The items stand in two columns of four, read down.
const ROWS = 4;
// How long the mouse rests on a service before it opens, so crossing the list on the way to the items changes nothing.
const HOVER_OPEN_MS = 90;
// The same while the mouse is on its way across the list to the shown service's items (headsFor), so a diagonal move
// no longer swaps the panel under it.
const AIM_OPEN_MS = 320;

function Arrow() {
  return (
    <svg className="mm-ar" aria-hidden="true">
      <use href="#i-arrow-right" />
    </svg>
  );
}

// The desktop Services menu, concept 2 of the five the client chose from (22 Dec, after kindgeek.com): the six
// services on the left; the one being pointed at shows what it includes in the middle, each item a link to that part
// of its page, and on the right a glass object that stands for it (ServiceGlass, client request; its photo instead on
// touch screens and without a graphics card). It opens on the service whose page is being shown, else on the first.
// Every service's list sits right after its link, so Tab reads it in order; the arrow keys step between the services.
export function ServicesMenu({ ref, open, fixed, onClose, onPointerEnter, onPointerLeave }: ServicesMenuProps) {
  const pathname = usePathname();
  const [shown, setShown] = useState(() =>
    Math.max(
      0,
      SERVICES.findIndex((service) => service.href === pathname),
    ),
  );
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef(0);
  const last = useRef<Point | null>(null);
  // the service waiting to open, and whether it waits the longer time
  const waiting = useRef<{ index: number; aim: boolean } | null>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const leave = () => {
    window.clearTimeout(timer.current);
    waiting.current = null;
  };
  const rest = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    const from = last.current;
    const to = { x: event.clientX, y: event.clientY };
    last.current = to;
    if (index === shown) return leave();
    const panel = list.current?.querySelector("li.on > .mm-pn")?.getBoundingClientRect();
    const aim = Boolean(from && panel && headsFor(from, to, panel));
    // a mouse still on its way keeps the service waiting; one that has settled on a row lets its wait run out
    if (!aim && waiting.current?.index === index && !waiting.current.aim) return;
    window.clearTimeout(timer.current);
    waiting.current = { index, aim };
    timer.current = window.setTimeout(
      () => {
        waiting.current = null;
        setShown(index);
      },
      aim ? AIM_OPEN_MS : HOVER_OPEN_MS,
    );
  };
  // a finger has no hover: its first tap on a service shows it, the next one opens its page
  const pick = (event: MouseEvent, index: number) => {
    if ((event.nativeEvent as globalThis.PointerEvent).pointerType === "touch" && index !== shown) {
      event.preventDefault();
      setShown(index);
      return;
    }
    onClose();
  };
  const step = (event: KeyboardEvent, index: number) => {
    const by = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!by) return;
    event.preventDefault();
    const links = list.current?.querySelectorAll<HTMLElement>(".mm-it");
    links?.[(index + by + SERVICES.length) % SERVICES.length]?.focus();
  };

  return (
    <div
      ref={ref}
      className={fixed ? "g-mm fx" : "g-mm"}
      id="g-mm"
      data-state={open ? "open" : "closed"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <ServiceObject clips={CLIPS} shown={shown} />
      <ul className="mm-list" ref={list} aria-label="Services">
        {SERVICES.map((service, index) => (
          <li key={service.href} className={index === shown ? "on" : undefined}>
            <Link
              className="mm-it"
              href={service.href}
              aria-current={pathname === service.href ? "page" : undefined}
              // a finger's first tap shows the service instead of opening it (pick below)
              data-tap-first={index === shown ? undefined : ""}
              onPointerEnter={(event) => rest(event, index)}
              onPointerMove={(event) => rest(event, index)}
              onPointerLeave={leave}
              onFocus={(event) => {
                // a finger's tap focuses the link before it clicks it: leave that one to the click
                if (event.currentTarget.matches(":focus-visible")) setShown(index);
              }}
              onKeyDown={(event) => step(event, index)}
              onClick={(event) => pick(event, index)}
            >
              <svg className="mm-ic" aria-hidden="true">
                <use href={`#i-${service.icon}`} />
              </svg>
              {service.label}
            </Link>
            <div className="mm-pn">
              <div className="mm-md">
                <p className="mm-h mm-in" aria-hidden="true">
                  {service.label}
                </p>
                <p className="mm-l mm-in">{service.line}</p>
                <ul className="mm-sub" aria-label={`${service.label} includes`}>
                  {service.items.map((item, n) => (
                    <li key={item.label} className="mm-in" style={{ "--n": n % ROWS } as CSSProperties}>
                      <Link href={item.href} onClick={onClose}>
                        {item.label}
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link className="mm-pic" href={service.href} onClick={onClose} data-no-zoom>
                <span className="mm-go">
                  See This Service
                  <span className="sr-only">: {service.label}</span>
                  <i>
                    <svg aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </i>
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="mm-ft">
        <Link href={ROUTES.services} onClick={onClose}>
          View All Services
          <Arrow />
        </Link>
        <a href={SITE.links.bookCall} onClick={onClose} target="_blank" rel="noopener">
          <span>
            <span className="mm-q">Not sure which fits?</span> Book A Free Call
          </span>
          <Arrow />
        </a>
      </div>
    </div>
  );
}
