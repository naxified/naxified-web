"use client";

import type { PointerEventHandler, Ref } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_NAV } from "@/content/navigation";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";

export type ServicesMenuProps = {
  ref: Ref<HTMLDivElement>;
  open: boolean;
  // under the scrolled (fixed) header
  fixed: boolean;
  onClose: () => void;
  onPointerEnter: PointerEventHandler;
  onPointerLeave: PointerEventHandler;
};

function Arrow() {
  return (
    <svg className="mm-ar" aria-hidden="true">
      <use href="#i-arrow-right" />
    </svg>
  );
}

// The desktop Services menu, after the reference the client chose: a wide white panel under the header bar,
// the three groups as columns split by hairlines (their names only for screen readers: the reference shows none,
// and the menu reads cleaner without them), each service a quiet row (a grey line icon, its name and an arrow, one
// muted line under it), and a text row at the bottom for every service and a free call.
export function ServicesMenu({ ref, open, fixed, onClose, onPointerEnter, onPointerLeave }: ServicesMenuProps) {
  const pathname = usePathname();
  return (
    <div
      ref={ref}
      className={fixed ? "g-mm fx" : "g-mm"}
      id="g-mm"
      data-state={open ? "open" : "closed"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <p className="mm-k">Services</p>
      <div className="mm-cols">
        {SERVICE_NAV.map((group, index) => (
          <div className="mm-col" key={group.title}>
            <p className="sr-only" id={`mm-g${index}`}>
              {group.title}
            </p>
            <ul aria-labelledby={`mm-g${index}`}>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} className="mm-it" href={link.href} onClick={onClose} aria-current={pathname === link.href ? "page" : undefined}>
                    <svg className="mm-ic" aria-hidden="true">
                      <use href={`#i-${link.icon}`} />
                    </svg>
                    <span className="mm-tx">
                      <b>
                        {link.label}
                        <Arrow />
                      </b>
                      <span>{link.line}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mm-ft">
        <Link prefetch={false} href={ROUTES.services} onClick={onClose}>
          View All Services
          <Arrow />
        </Link>
        <a href={SITE.links.bookCall} onClick={onClose} target="_blank" rel="noopener">
          <span className="mm-q">Not sure which fits?</span> Book A Free Call
          <Arrow />
        </a>
      </div>
    </div>
  );
}
