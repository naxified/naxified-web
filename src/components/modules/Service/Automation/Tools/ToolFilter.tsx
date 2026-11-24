"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";

// The tools section's filters (after Magic UI's orbiting circles, with category filters asked by the client): each
// group's heading is a toggle button (data-filter); pressing one lights that group's tools on the orbits and dims
// the rest (data-cat on the section, read by the CSS), pressing it again shows them all. Pointing at a group
// previews it the same way. It marks the block "js" so the headings look pressable only when they work, and keeps
// each button's aria-pressed in step. Without JavaScript every group and its tools simply show.
export function ToolFilter({ className, children }: { className: string; children: ReactNode }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    box.classList.add("js");
    box.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === chosen));
    });
  }, [chosen]);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const button = (event.target as Element).closest<HTMLElement>("[data-filter]");
    const id = button?.dataset.filter;
    if (!id) return;
    setChosen((now) => (now === id ? null : id));
    setPeek(null);
  };

  const onPointerOver = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const group = (event.target as Element).closest<HTMLElement>("[data-g]");
    setPeek(group?.closest(".tc-gs") ? (group.dataset.g ?? null) : null);
  };

  return (
    <div
      className={className}
      ref={root}
      data-cat={peek ?? chosen ?? undefined}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerLeave={() => setPeek(null)}
    >
      {children}
    </div>
  );
}
