// Runs `start` while the media query does not match, and undoes it (what `start` returns) while it does: a tablet
// turned round, a window resized across a breakpoint or reduced motion switched on gets the layout of its new state
// without a reload. Returns the clean-up for a useEffect.
export function unlessMedia(query: string, start: () => () => void): () => void {
  const media = window.matchMedia(query);
  let stop: (() => void) | undefined;
  const update = () => {
    if (media.matches) {
      stop?.();
      stop = undefined;
    } else {
      stop ??= start();
    }
  };
  update();
  media.addEventListener("change", update);
  return () => {
    media.removeEventListener("change", update);
    stop?.();
    stop = undefined;
  };
}
