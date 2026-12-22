"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";

// How long the Services menu waits before closing once the mouse has left it, so the pointer can cross the
// gap between the link and the menu.
const HOVER_CLOSE_MS = 160;
// How long the menu stays in the page after it closes, for its closing animation (none with reduced motion).
const LEAVE_MS = 220;

const FOCUSABLE = "a[href], button:not([disabled])";

// the links that can take focus now (the lists of the services not being shown are display: none)
function focusables(root: HTMLElement | null): HTMLElement[] {
  if (!root) return [];
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.closest("[inert]") && el.tabIndex >= 0 && el.getClientRects().length > 0);
}

// The open/closed state of the desktop Services menu and its keyboard behaviour. The menu sits after the header
// in the page, so the focus order is managed here: Tab from the arrow button goes into the menu, Shift+Tab from
// its first link goes back, Tab past its last link closes it and moves on to Projects, and Escape closes it and
// returns focus to the arrow button. A mouse opens it by resting on "Services" (asked by the client).
export function useServicesMenu() {
  const [open, setOpen] = useState(false);
  // stays true while the closing animation plays
  const [mounted, setMounted] = useState(false);
  const dd = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef(0);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setMounted(false), reduced ? 0 : LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  const hoverOpen = useCallback((event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    setOpen(true);
    setMounted(true);
  }, []);
  const hoverClose = useCallback((event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(false), HOVER_CLOSE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // a mouse has already opened the menu by hovering, so its click keeps it open; keyboard and touch toggle
  const onToggle = useCallback((event: ReactMouseEvent) => {
    setOpen((was) => (event.nativeEvent as PointerEvent).pointerType === "mouse" || !was);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null;
      const inside = !!active && (!!menu.current?.contains(active) || !!dd.current?.contains(active));
      if (event.key === "Escape") {
        setOpen(false);
        if (inside) toggle.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !inside) return;
      const items = focusables(menu.current);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (!event.shiftKey && active === toggle.current) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        toggle.current?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        setOpen(false);
        (dd.current?.nextElementSibling as HTMLElement | null)?.focus();
      }
    };
    // focus that moves anywhere else (a click, a screen reader) closes the menu
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !menu.current?.contains(next) && !dd.current?.contains(next)) setOpen(false);
    };
    const panel = menu.current;
    window.addEventListener("keydown", onKey);
    panel?.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("keydown", onKey);
      panel?.removeEventListener("focusout", onFocusOut);
    };
  }, [open, mounted]);

  return { open, mounted, close, hoverOpen, hoverClose, onToggle, ddRef: dd, toggleRef: toggle, menuRef: menu };
}
