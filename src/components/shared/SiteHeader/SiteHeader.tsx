"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Roll } from "@/components/shared/Roll/Roll";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { warmGlassScene } from "./glassScene";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import { useServicesMenu } from "./useServicesMenu";
import { useStickyHeader } from "./useStickyHeader";
import brandNaxifiedHorizontalFullcolor from "@/assets/brand/naxified-horizontal-fullcolor.svg";
import { SITE } from "@/content/site";

// The glass header and the Services mega menu. Client side only for the open/closed menus and the
// scrolled state; everything inside is plain links. "Services" is a link to the services page; the menu
// opens when a mouse rests on it (asked by the client) or from the arrow button beside it (keyboard, touch).
export function SiteHeader() {
  const { open: menuOpen, mounted: menuMounted, close: closeMenu, hoverOpen, hoverClose, onToggle, ddRef, toggleRef, menuRef } = useServicesMenu();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stuck, onDark } = useStickyHeader();
  // The link to the page being shown is marked current (and highlighted by the design's CSS).
  const pathname = usePathname();
  // the page itself is "page"; a section's own pages (a service, a case study) mark their section "true"
  const current = (href: string) =>
    pathname === href ? ("page" as const) : href !== ROUTES.home && pathname.startsWith(`${href}/`) ? ("true" as const) : undefined;
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Escape closes the phone menu and returns focus to its button (the Services menu handles its own keys).
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMobile();
      document.getElementById("m-tg")?.focus();
    };
    window.addEventListener("keydown", onKey);
    // The sheet is drawn only below 1180px: if the screen grows past that while it is open (a tablet turned, a window
    // widened), close it, or it would stand unstyled over the page with the scroll still locked (front-end review).
    const narrow = window.matchMedia("(max-width: 1180px)");
    const onWiden = () => {
      if (!narrow.matches) closeMobile();
    };
    narrow.addEventListener("change", onWiden);
    return () => {
      window.removeEventListener("keydown", onKey);
      narrow.removeEventListener("change", onWiden);
    };
  }, [mobileOpen, closeMobile]);

  const headerClass = [stuck ? (onDark ? "g-nav stuck dk" : "g-nav stuck") : "g-nav", mobileOpen && "m-open"].filter(Boolean).join(" ");

  return (
    <>
      <header className={headerClass} onPointerEnter={warmGlassScene}>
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
              <Roll>Home</Roll>
            </Link>{" "}
            <span ref={ddRef} className={menuOpen ? "dd on" : "dd"} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <Link href={ROUTES.services} aria-current={current(ROUTES.services)} onClick={closeMenu}>
                <Roll>Services</Roll>
              </Link>
              <button
                ref={toggleRef}
                type="button"
                className="ci"
                onClick={onToggle}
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
              <Roll>Projects</Roll>
            </Link>
            <Link href={ROUTES.reviews} aria-current={current(ROUTES.reviews)}>
              <Roll>Reviews</Roll>
            </Link>
            <Link href={ROUTES.about} aria-current={current(ROUTES.about)}>
              <Roll>About Us</Roll>
            </Link>
            <Link href={ROUTES.contact} aria-current={current(ROUTES.contact)}>
              <Roll>Contact Us</Roll>
            </Link>
          </nav>
        </div>
        <div className="r">
          <a className="tl" href={SITE.links.phone} aria-label={`Call or WhatsApp us at ${SITE.phone}`} title={SITE.phone}>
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
      {menuMounted && (
        <>
          <button
            type="button"
            className={stuck ? "g-scrim fx" : "g-scrim"}
            data-state={menuOpen ? "open" : "closed"}
            onClick={closeMenu}
            aria-label="Close the services menu"
            tabIndex={-1}
          />
          <ServicesMenu ref={menuRef} open={menuOpen} fixed={stuck} onClose={closeMenu} onPointerEnter={hoverOpen} onPointerLeave={hoverClose} />
        </>
      )}
    </>
  );
}
