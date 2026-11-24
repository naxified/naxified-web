"use client";

import type { PointerEventHandler, Ref, RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { SERVICE_NAV } from "@/content/navigation";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";

export type ServicesMenuProps = {
  ref: Ref<HTMLDivElement>;
  // the Services pill the menu opens from
  anchor: RefObject<HTMLSpanElement | null>;
  open: boolean;
  // under the scrolled (fixed) header
  fixed: boolean;
  onClose: () => void;
  onPointerEnter: PointerEventHandler;
  onPointerLeave: PointerEventHandler;
};

// The desktop Services mega menu: the six services in their three groups, and a call card.
export function ServicesMenu({ ref, open, fixed, onClose, onPointerEnter, onPointerLeave }: ServicesMenuProps) {
  return (
    <div
      ref={ref}
      className={fixed ? "g-mm fx" : "g-mm"}
      id="g-mm"
      data-state={open ? "open" : "closed"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="ls">
        {SERVICE_NAV.map((group) => (
          <div className="grp" key={group.title}>
            <span className="gh">
              <i className="g-dia" />
              {group.title}
            </span>{" "}
            {group.links.map((link) => (
              <Link className="it" href={link.href} onClick={onClose} key={link.href}>
                <span className="ti">
                  <svg className="ico" aria-hidden="true">
                    <use href={`#i-${link.icon}`} />
                  </svg>
                </span>
                <span>
                  <b>{link.label}</b>
                  <em>{link.line}</em>
                </span>
              </Link>
            ))}
          </div>
        ))}
        <div className="ft">
          <span>Six services to design, build and grow your business online.</span>
          <Link href={ROUTES.services} onClick={onClose}>
            View All Services
            <svg className="ico" aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </Link>
        </div>
      </div>
      <div className="cta hz au">
        <span className="hz-fx" aria-hidden="true">
          <span className="beam">
            <i />
            <i />
            <i />
          </span>
          <span className="gr" />
          <span className="ln" />
        </span>{" "}
        <span className="k">Not Sure Yet?</span>{" "}
        <b>
          Start With A<br />
          <i>30 Minute Call.</i>
        </b>
        <p>Tell Habib what you are building. You leave with a clear scope and a fixed quote.</p>
        <a className="btn btn-forest btn-sm" href={SITE.links.bookCall} onClick={onClose} target="_blank" rel="noopener">
          Book A Free Call
          <span className="ic ph">
            <Image sizes="64px" src={founderHabibFace} alt="" />
          </span>
        </a>
      </div>
    </div>
  );
}
