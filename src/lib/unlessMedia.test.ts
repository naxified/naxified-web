import { afterEach, describe, expect, it, vi } from "vitest";
import { unlessMedia } from "./unlessMedia";

function fakeMedia(matches: boolean) {
  const listeners = new Set<() => void>();
  const media = {
    matches,
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  };
  vi.stubGlobal("window", { matchMedia: () => media });
  return {
    listeners,
    set(next: boolean) {
      media.matches = next;
      listeners.forEach((fn) => fn());
    },
  };
}

describe("unlessMedia", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("starts and stops as the query changes, once each", () => {
    const media = fakeMedia(false);
    const stop = vi.fn();
    const start = vi.fn(() => stop);
    const end = unlessMedia("(max-width: 640px)", start);
    expect(start).toHaveBeenCalledTimes(1);
    media.set(true);
    expect(stop).toHaveBeenCalledTimes(1);
    media.set(false);
    expect(start).toHaveBeenCalledTimes(2);
    end();
    expect(stop).toHaveBeenCalledTimes(2);
    expect(media.listeners.size).toBe(0);
  });

  it("does nothing while the query matches", () => {
    fakeMedia(true);
    const start = vi.fn(() => () => {});
    unlessMedia("(max-width: 640px)", start)();
    expect(start).not.toHaveBeenCalled();
  });
});
