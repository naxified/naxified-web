"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV, SERVICE_NAV } from "@/content/navigation";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

// The phone and tablet menu (below 1180px, where the centred desktop nav no longer fits).
// A sheet under the header: main links, the services as the desktop menu lists them, and the ways to get in touch.
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    // Keep the page behind still, and start keyboard users inside the menu.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="m-nav" id="m-nav" ref={panel} data-lenis-prevent>
      <nav aria-label="Mobile">
        <ul className="m-main">
          {MAIN_NAV.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onClose} aria-current={link.href === pathname ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-h" id="m-svc-h">
          Services
        </p>
        <div className="m-svc" role="group" aria-labelledby="m-svc-h">
          {SERVICE_NAV.map((group, index) => (
            <div key={group.title}>
              <span className="sr-only" id={`m-g${index}`}>
                {group.title}
              </span>
              <ul aria-labelledby={`m-g${index}`}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={onClose} aria-current={link.href === pathname ? "page" : undefined}>
                      <svg className="m-ic" aria-hidden="true">
                        <use href={`#i-${link.icon}`} />
                      </svg>
                      <span>
                        <b>{link.label}</b>
                        <em>{link.line}</em>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="m-sf">
          <Link href={ROUTES.services} onClick={onClose}>
            View All Services
            <svg aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </Link>
          <a href={SITE.links.bookCall} target="_blank" rel="noopener" onClick={onClose}>
            <span>Not sure which fits?</span> Book A Free Call
            <svg aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </a>
        </div>
      </nav>
      <div className="m-cta">
        <Link className="btn btn-forest" href={ROUTES.contact} onClick={onClose}>
          Start A Project
          <span className="ic">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </span>
        </Link>
        <a className="btn btn-white" href={SITE.links.whatsapp} target="_blank" rel="noopener noreferrer" onClick={onClose}>
          Chat On WhatsApp
          <span className="ic lg">
            <Image src={toolsWhatsapp} alt="" />
          </span>
        </a>
        <a className="m-tel" href={SITE.links.phone}>
          Call {SITE.phone}
        </a>
      </div>
    </div>
  );
}
