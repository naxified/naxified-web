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
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_NAV } from "@/content/navigation";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { ServiceGlass } from "./ServiceGlass";
import { canShowGlass } from "./glassScene";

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
// The items stand in two columns of four, read down.
const ROWS = 4;
// The picture fills a frame this tall (13-mega-menu.css), cropped at the sides, so this is what decides its size.
const PICTURE_HEIGHT = 444;
// How long the mouse rests on a service before it opens, so crossing the list on the way to the items changes nothing.
const HOVER_OPEN_MS = 90;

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
  // the photos are only rendered, and so only downloaded, where the glass objects can't be shown
  const [glass, setGlass] = useState(canShowGlass);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const rest = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(index), HOVER_OPEN_MS);
  };
  const leave = () => window.clearTimeout(timer.current);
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
      {glass && <ServiceGlass shown={shown} onFail={() => setGlass(false)} />}
      <ul className="mm-list" ref={list} aria-label="Services">
        {SERVICES.map((service, index) => (
          <li key={service.href} className={index === shown ? "on" : undefined}>
            <Link
              className="mm-it"
              href={service.href}
              aria-current={pathname === service.href ? "page" : undefined}
              onPointerEnter={(event) => rest(event, index)}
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
              <Link className={glass ? "mm-pic" : "mm-pic ph"} href={service.href} onClick={onClose} data-no-zoom>
                {!glass && (
                  <Image
                    src={service.image}
                    alt=""
                    loading="eager"
                    sizes={`${Math.round((PICTURE_HEIGHT * service.image.width) / service.image.height)}px`}
                    style={{ objectPosition: `${service.focus} 50%` }}
                  />
                )}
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
