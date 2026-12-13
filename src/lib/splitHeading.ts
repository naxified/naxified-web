import { SplitText } from "@/lib/gsap";

export type SplitHeading = { units: HTMLElement[]; revert: () => void };

// Splits a heading for its rise out of a mask (client request: GSAP text animation, after musemind.com): by lines
// for section headings, by characters for the page's title. Screen readers keep reading the whole heading (aria
// "auto"). Text inside a gradient accent (.it, .n-ac: the gradient is clipped to the text) would restart the
// gradient in every piece, so each word or character there is given the accent's own gradient, sized to the
// accent and shifted to its place in it: the accent still reads as one gradient, as drawn. Revert once the rise is
// over, and the heading is exactly the server's HTML again.
export function splitHeading(heading: HTMLElement, by: "lines" | "chars"): SplitHeading {
  const split = SplitText.create(heading, {
    type: by === "lines" ? "lines,words" : "words,chars",
    mask: by,
    linesClass: "nxl",
    wordsClass: "nxw",
    charsClass: "nxc",
    aria: "auto",
  });
  const pieces = (by === "lines" ? split.words : split.chars) as HTMLElement[];
  const accentOf = (piece: HTMLElement): Element | null => {
    let node: Element | null = piece.parentElement;
    while (node && node !== heading) {
      if (node.matches(".it, .n-ac")) return node;
      const style = getComputedStyle(node);
      if ((style.backgroundClip || style.getPropertyValue("-webkit-background-clip")).includes("text") && style.backgroundImage !== "none") return node;
      node = node.parentElement;
    }
    return null;
  };
  // the accent's box: the union of its pieces (a cloned accent split over two lines is several elements)
  const groups = new Map<string, { image: string; box: DOMRect; pieces: HTMLElement[] }>();
  for (const piece of pieces) {
    const accent = accentOf(piece);
    if (!accent) continue;
    const image = getComputedStyle(accent).backgroundImage;
    if (image === "none") continue;
    const key = image;
    const at = piece.getBoundingClientRect();
    const group = groups.get(key);
    if (!group) groups.set(key, { image, box: DOMRect.fromRect(at), pieces: [piece] });
    else {
      const b = group.box;
      const left = Math.min(b.left, at.left);
      const top = Math.min(b.top, at.top);
      group.box = new DOMRect(left, top, Math.max(b.right, at.right) - left, Math.max(b.bottom, at.bottom) - top);
      group.pieces.push(piece);
    }
  }
  for (const { image, box, pieces: own } of groups.values()) {
    for (const piece of own) {
      const at = piece.getBoundingClientRect();
      Object.assign(piece.style, {
        backgroundImage: image,
        backgroundSize: `${box.width}px ${box.height}px`,
        backgroundPosition: `${box.left - at.left}px ${box.top - at.top}px`,
        backgroundRepeat: "no-repeat",
        webkitBackgroundClip: "text",
        backgroundClip: "text",
        webkitTextFillColor: "transparent",
      });
    }
  }
  const units = (by === "lines" ? split.lines : split.chars) as HTMLElement[];
  return { units, revert: () => split.revert() };
}
