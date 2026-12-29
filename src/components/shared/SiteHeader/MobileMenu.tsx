"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV, SERVICE_NAV, type NavLink } from "@/content/navigation";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

// The phone and tablet menu (below 1180px, where the centred desktop nav no longer fits).
// A sheet under the header: main links in the desktop order, Services as an accordion (tap it to open the
// services below it, as the desktop menu lists them; client, 19 Dec: the always-open list under a small label
// read as part of the page, not as a menu), and the ways to get in touch.
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  // The sheet mounts on each open, so Services starts closed again (open on a services page).
  return open ? <Sheet onClose={onClose} /> : null;
}

function Sheet({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const onService = pathname === ROUTES.services || pathname.startsWith(`${ROUTES.services}/`);
  const [svcOpen, setSvcOpen] = useState(onService);
  const panelId = useId();

  useEffect(() => {
    // Keep the page behind still, and start keyboard users inside the menu.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    // The page behind the sheet is out of reach while it is open (inert): Tab and screen readers stay on the header
    // and the menu instead of walking into the hidden page (front-end review, 21 Dec).
    const sheet = panel.current;
    // On Home the header and the sheet stand inside the banner, so the rest of the page is not beside them.
    const page = document.querySelectorAll("main, footer, a.skip");
    const behind = [...new Set([...(sheet?.parentElement?.children ?? []), ...page])].filter(
      (el): el is HTMLElement => el instanceof HTMLElement && !el.contains(sheet) && el.tagName !== "HEADER" && !el.inert,
    );
    behind.forEach((el) => (el.inert = true));
    return () => {
      document.body.style.overflow = overflow;
      behind.forEach((el) => (el.inert = false));
    };
  }, []);

  return (
    <div className="m-nav" id="m-nav" ref={panel} data-lenis-prevent>
      <nav aria-label="Mobile">
        <ul className="m-main">
          {MAIN_NAV.map((link, i) => (
            <MainItem key={link.href} link={link} pathname={pathname} onClose={onClose}>
              {i === 0 ? (
                <li className={svcOpen ? "m-acc on" : "m-acc"}>
                  <button type="button" className="m-acc-t" aria-expanded={svcOpen} aria-controls={panelId} onClick={() => setSvcOpen((v) => !v)}>
                    <span className={onService ? "m-cur" : undefined}>Services</span>
                    <svg aria-hidden="true">
                      <use href="#i-chevron-down" />
                    </svg>
                  </button>
                  <div className="m-acc-p" id={panelId} inert={!svcOpen}>
                    <div className="m-acc-in">
                      <Link className="m-all" href={ROUTES.services} onClick={onClose} aria-current={pathname === ROUTES.services ? "page" : undefined}>
                        All Services
                        <svg aria-hidden="true">
                          <use href="#i-arrow-right" />
                        </svg>
                      </Link>
                      <div className="m-svc">
                        {SERVICE_NAV.map((group, index) => (
                          <div key={group.title}>
                            <span className="sr-only" id={`m-g${index}`}>
                              {group.title}
                            </span>
                            <ul aria-labelledby={`m-g${index}`}>
                              {group.links.map((svc) => (
                                <li key={svc.href}>
                                  <Link href={svc.href} onClick={onClose} aria-current={svc.href === pathname ? "page" : undefined}>
                                    <svg className="m-ic" aria-hidden="true">
                                      <use href={`#i-${svc.icon}`} />
                                    </svg>
                                    <span>
                                      <b>{svc.label}</b>
                                      <em>{svc.line}</em>
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="m-sf">
                        <a href={SITE.links.bookCall} target="_blank" rel="noopener" onClick={onClose}>
                          <span>Not sure which fits?</span> Book A Free Call
                          <svg aria-hidden="true">
                            <use href="#i-arrow-right" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ) : null}
            </MainItem>
          ))}
        </ul>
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

// A main link; Services follows Home, as in the desktop header.
function MainItem({ link, pathname, onClose, children }: { link: NavLink; pathname: string; onClose: () => void; children: ReactNode }) {
  return (
    <>
      <li>
        <Link href={link.href} onClick={onClose} aria-current={link.href === pathname ? "page" : undefined}>
          {link.label}
        </Link>
      </li>
      {children}
    </>
  );
}
