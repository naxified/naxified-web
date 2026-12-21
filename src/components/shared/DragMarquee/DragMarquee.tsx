"use client";

import { useRef, useState, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { isClickFromDrag, isDrag, wrapTime } from "@/lib/drag";

type DragMarqueeProps = {
  // The marquee's own container class (its CSS animates the .trk inside it).
  className: string;
  style?: CSSProperties;
  children: ReactNode;
} & Pick<HTMLAttributes<HTMLDivElement>, "role" | "aria-label" | "aria-hidden">;

type Drag = { id: number; x: number; dx: number; animation: Animation; start: number; pxPerMs: number; duration: number };

// Lets a visitor grab a running CSS marquee and pull it either way with a mouse or a finger. The track keeps
// its own CSS animation: a drag only pauses it (class "dragging") and moves its clock, so it wraps seamlessly
// and carries on from where it was let go. With reduced motion there is no animation and nothing to drag.
export function DragMarquee({ className, style, children, ...aria }: DragMarqueeProps) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  // When the last drag ended, so the click it fires is not a click on what sits under the pointer.
  const dragEnded = useRef<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const track = box.current?.querySelector<HTMLElement>(".trk");
    const animation = track?.getAnimations()[0];
    const duration = Number(animation?.effect?.getComputedTiming().duration);
    if (!track || !animation || !duration) return;
    // How far the track moves per millisecond of animation time, measured on the animation itself.
    const start = Number(animation.currentTime ?? 0) % duration;
    const probe = start > duration - 2000 ? start - 1000 : start + 1000;
    const x = (time: number) => {
      animation.currentTime = time;
      return new DOMMatrix(getComputedStyle(track).transform).m41;
    };
    const pxPerMs = (x(probe) - x(start)) / (probe - start);
    animation.currentTime = start;
    if (!pxPerMs) return;
    drag.current = { id: event.pointerId, x: event.clientX, dx: 0, animation, start, pxPerMs, duration };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    d.dx = event.clientX - d.x;
    if (!dragging && isDrag(d.dx)) {
      setDragging(true);
      box.current?.setPointerCapture(event.pointerId);
    }
    if (isDrag(d.dx)) d.animation.currentTime = wrapTime(d.start + d.dx / d.pxPerMs, d.duration);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!isDrag(d.dx)) return;
    // A drag is not a click on whatever sits under the pointer: only the click fired right after it is held back (a
    // finger's swipe fires none, and waiting for "the next click" would swallow a later real tap).
    dragEnded.current = performance.now();
    setDragging(false);
  };

  return (
    <div
      ref={box}
      className={dragging ? `${className} dragging` : className}
      style={style}
      {...aria}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={(event) => {
        if (!isClickFromDrag(dragEnded.current, performance.now())) return;
        dragEnded.current = null;
        event.preventDefault();
      }}
    >
      {children}
    </div>
  );
}
