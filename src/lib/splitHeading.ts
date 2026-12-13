import { SplitText } from "@/lib/gsap";

export type SplitHeading = { words: HTMLElement[]; revert: () => void };

// Splits a heading into words, each in its own mask, for the word-by-word rise (client request: GSAP text
// animation). Screen readers keep reading the whole heading (aria "auto"). Words inside a gradient accent (.it,
// .n-ac: the gradient is clipped to the text) would each restart the gradient, so every such word is given the
// accent's own gradient, sized to the accent and shifted to the word's place in it: the line reads as one gradient,
// as drawn. Revert once the rise is over, and the heading is exactly the server's HTML again.
export function splitHeading(heading: HTMLElement): SplitHeading {
  const split = SplitText.create(heading, { type: "words", mask: "words", wordsClass: "nxw", aria: "auto" });
  const words = split.words as HTMLElement[];
  const painted = new Map<Element, DOMRect>();
  for (const word of words) {
    let accent: Element | null = word.parentElement;
    while (accent && accent !== heading) {
      const style = getComputedStyle(accent);
      if ((style.backgroundClip || style.getPropertyValue("-webkit-background-clip")).includes("text") && style.backgroundImage !== "none") break;
      accent = accent.parentElement;
    }
    if (!accent || accent === heading) continue;
    const box = painted.get(accent) ?? accent.getBoundingClientRect();
    painted.set(accent, box);
    const at = word.getBoundingClientRect();
    Object.assign(word.style, {
      backgroundImage: getComputedStyle(accent).backgroundImage,
      backgroundSize: `${box.width}px ${box.height}px`,
      backgroundPosition: `${box.left - at.left}px ${box.top - at.top}px`,
      backgroundRepeat: "no-repeat",
      webkitBackgroundClip: "text",
      backgroundClip: "text",
      webkitTextFillColor: "transparent",
    });
  }
  return { words, revert: () => split.revert() };
}
