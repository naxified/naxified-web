// A link label that rolls on hover (client request, after musemind.com): the words slide up out of their line and a
// copy of them slides in from below. The copy is the text's own shadow, so screen readers hear the label once and it
// takes the link's colour as that changes. At rest it is exactly the plain label; the motion is in globals.css (.rl).
export function Roll({ children }: { children: string }) {
  return (
    <span className="n-roll">
      <span>{children}</span>
    </span>
  );
}
