"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceGroup } from "@/content/about/serviceGroups";

const pad = (n: number) => String(n + 1).padStart(2, "0");
// How long the mouse rests on a row before it opens (ms), so passing over rows, or the page scrolling under a
// still mouse, opens nothing.
const HOVER_MS = 220;

// The three service groups as rows that open one at a time (asked by the client): each row shows its number,
// name and tools; pointing at a row, or pressing it, opens it to show the group's promise, its services and a
// picture of the work. The first row starts open, so the section never looks empty. A row opens under the mouse
// only once the mouse moves on it and rests a moment, never while the page is scrolling.
export function ServiceRows({ groups }: { groups: ServiceGroup[] }) {
  const [open, setOpen] = useState(0);
  const timer = useRef(0);
  const scrolling = useRef(0);
  useEffect(() => {
    const onScroll = (event: Event) => {
      scrolling.current = event.timeStamp;
      window.clearTimeout(timer.current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer.current);
    };
  }, []);
  // `now` is the pointer event's time stamp, on the same clock as the scroll events'
  const intend = (i: number, now: number) => {
    window.clearTimeout(timer.current);
    if (now - scrolling.current < 300) return;
    timer.current = window.setTimeout(() => setOpen(i), HOVER_MS);
  };
  return (
    <div className="xr">
      {groups.map((group, i) => {
        const isOpen = open === i;
        return (
          <div
            key={group.name}
            className={isOpen ? "xr-r on" : "xr-r"}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse" && open !== i) intend(i, event.timeStamp);
            }}
            onPointerLeave={() => window.clearTimeout(timer.current)}
          >
            <h3>
              <button type="button" className="xr-h" aria-expanded={isOpen} aria-controls={`xr-p${i}`} onClick={() => setOpen(i)}>
                <span className="no" aria-hidden="true">
                  {pad(i)}
                </span>
                <span className="nm">{group.name}</span>
                <span className="tl" aria-hidden="true">
                  {group.tools.map((tool) => (
                    <span key={tool.name} title={tool.name}>
                      <Image src={tool.logo} alt="" />
                    </span>
                  ))}
                </span>
                <span className="ar" aria-hidden="true">
                  <svg>
                    <use href="#i-arrow-down" />
                  </svg>
                </span>
              </button>
            </h3>
            <div className="xr-p" id={`xr-p${i}`} role="region" aria-label={group.name} inert={!isOpen}>
              <div className="xr-in">
                <div className="xr-im">
                  <Image src={group.image} alt={group.imageAlt} sizes="(max-width: 1023px) calc(100vw - 48px), 520px" />
                </div>
                <div className="xr-tx">
                  <p className="ld">{group.text}</p>
                  <ul>
                    {group.services.map((service) => (
                      <li key={service.name}>
                        <Link href={service.href}>
                          <b>
                            {service.name}
                            {service.short && <small>{service.short}</small>}
                          </b>
                          <em>{service.text}</em>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-arrow-up-right" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="tn">{group.tools.map((tool) => tool.name).join(" · ")}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
