"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { MobileMenu } from "./MobileMenu";
import { useStickyHeader } from "./useStickyHeader";
import brandNaxifiedHorizontalFullcolor from "@/assets/brand/naxified-horizontal-fullcolor.svg";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { SITE } from "@/content/site";

// How long the Services menu waits before closing once the mouse has left it, so the pointer can cross the
// gap between the link and the menu.
const HOVER_CLOSE_MS = 160;

// The glass header and the Services mega menu. Client side only for the open/closed menu and the
// scrolled state; everything inside is plain links. "Services" is a link to the services page; the menu
// opens when a mouse rests on it (asked by the client) or from the arrow button beside it (keyboard, touch).
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stuck, onDark } = useStickyHeader();
  // The link to the page being shown is marked current (and highlighted by the design's CSS).
  const pathname = usePathname();
  // the page itself is "page"; a section's own pages (a service, a case study) mark their section "true"
  const current = (href: string) =>
    pathname === href ? ("page" as const) : href !== ROUTES.home && pathname.startsWith(`${href}/`) ? ("true" as const) : undefined;
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const hoverTimer = useRef(0);
  const hoverOpen = useCallback((event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    setMenuOpen(true);
  }, []);
  const hoverClose = useCallback((event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMenuOpen(false), HOVER_CLOSE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Escape closes either menu, like any other disclosure.
  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      if (mobileOpen) {
        closeMobile();
        document.getElementById("m-tg")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, mobileOpen, closeMenu, closeMobile]);

  const headerClass = [stuck ? (onDark ? "g-nav stuck dk" : "g-nav stuck") : "g-nav", mobileOpen && "m-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="n-lk">
          <Link className="brand" href={ROUTES.home} aria-label="Naxified home">
            <Image src={brandNaxifiedHorizontalFullcolor} alt="Naxified" />
            <span>
              Design, Build
              <br />
              &amp; Growth
            </span>
          </Link>
          <nav aria-label="Main">
            <Link href={ROUTES.home} aria-current={current(ROUTES.home)}>
              Home
            </Link>{" "}
            <span className={menuOpen ? "dd on" : "dd"} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <Link href={ROUTES.services} aria-current={current(ROUTES.services)} onClick={closeMenu}>
                Services
              </Link>
              <button
                type="button"
                className="ci"
                // a mouse has already opened the menu by hovering, so its click keeps it open; keyboard and touch toggle
                onClick={(event) => setMenuOpen((open) => (event.nativeEvent as PointerEvent).pointerType === "mouse" || !open)}
                aria-expanded={menuOpen}
                aria-controls="g-mm"
                aria-label="Show the services menu"
              >
                <svg aria-hidden="true">
                  <use href="#i-arrow-down" />
                </svg>
              </button>
            </span>{" "}
            <Link href={ROUTES.projects} aria-current={current(ROUTES.projects)}>
              Projects
            </Link>
            <Link href={ROUTES.reviews} aria-current={current(ROUTES.reviews)}>
              Reviews
            </Link>
            <Link href={ROUTES.about} aria-current={current(ROUTES.about)}>
              About Us
            </Link>
            <Link href={ROUTES.contact} aria-current={current(ROUTES.contact)}>
              Contact Us
            </Link>
          </nav>
        </div>
        <div className="r">
          <a className="tl" href={SITE.links.phone} aria-label="Call or WhatsApp us at +1 478 654 9481" title="+1 478 654 9481">
            <svg aria-hidden="true">
              <use href="#i-phone" />
            </svg>
          </a>{" "}
          <Link className="btn btn-forest btn-sm" href={ROUTES.contact}>
            Start A Project
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </Link>
          <button
            id="m-tg"
            type="button"
            className="m-tg"
            aria-expanded={mobileOpen}
            aria-controls="m-nav"
            aria-label={mobileOpen ? "Close the menu" : "Open the menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={closeMobile} />
      {menuOpen && (
        <>
          <button type="button" className={stuck ? "g-scrim fx" : "g-scrim"} onClick={closeMenu} aria-label="Close the services menu" />
          <div className={stuck ? "g-mm fx" : "g-mm"} id="g-mm" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
            <div className="ls">
              <div className="grp">
                <span className="gh">
                  <i className="g-dia" />
                  Design
                </span>{" "}
                <Link className="it" href={ROUTES.service.brand} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-palette" />
                    </svg>
                  </span>
                  <span>
                    <b>Brand Identity Design</b>
                    <em>Logos and brand systems people remember.</em>
                  </span>
                </Link>{" "}
                <Link className="it" href={ROUTES.service.uiUx} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-pen-tool" />
                    </svg>
                  </span>
                  <span>
                    <b>Website UI/UX Design</b>
                    <em>Websites people understand at a glance.</em>
                  </span>
                </Link>
              </div>
              <div className="grp">
                <span className="gh">
                  <i className="g-dia" />
                  Development
                </span>{" "}
                <Link className="it" href={ROUTES.service.development} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-code-xml" />
                    </svg>
                  </span>
                  <span>
                    <b>Website Development</b>
                    <em>Fast sites your team can edit.</em>
                  </span>
                </Link>{" "}
                <Link className="it" href={ROUTES.service.ecommerce} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-cart" />
                    </svg>
                  </span>
                  <span>
                    <b>E-commerce Development</b>
                    <em>Online stores built to sell.</em>
                  </span>
                </Link>
              </div>
              <div className="grp">
                <span className="gh">
                  <i className="g-dia" />
                  Growth &amp; Optimization
                </span>{" "}
                <Link className="it" href={ROUTES.service.seo} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-search" />
                    </svg>
                  </span>
                  <span>
                    <b>
                      Search Engine Optimization<small className="ab">SEO</small>
                    </b>
                    <em>Found on Google by the right customers.</em>
                  </span>
                </Link>{" "}
                <Link className="it" href={ROUTES.service.aeo} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-message-circle" />
                    </svg>
                  </span>
                  <span>
                    <b>
                      Answer Engine Optimization<small className="ab">AEO</small>
                    </b>
                    <em>Show up when people ask ChatGPT or Google AI.</em>
                  </span>
                </Link>{" "}
                <Link className="it" href={ROUTES.service.automation} onClick={closeMenu}>
                  <span className="ti">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-bot" />
                    </svg>
                  </span>
                  <span>
                    <b>AI Automation</b>
                    <em>Every lead answered, day and night.</em>
                  </span>
                </Link>
              </div>
              <div className="ft">
                <span>Seven services to design, build and grow your business online.</span>
                <Link href={ROUTES.services} onClick={closeMenu}>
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
              <a className="btn btn-forest btn-sm" href={SITE.links.bookCall} onClick={closeMenu} target="_blank" rel="noopener">
                Book A Free Call
                <span className="ic ph">
                  <Image sizes="64px" src={founderHabibFace} alt="" />
                </span>
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
