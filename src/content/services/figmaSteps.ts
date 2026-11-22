// Website Design page, "Watch A Page Come Together": the eight steps the Figma board plays through as it designs the
// Kordal homepage (Kordal Coffee Roasters is a sample brand we made up to show the work). Each is one page of the
// Figma file, named in its Pages list, with the line the caption shows while it plays.
export type FigmaStep = { page: string; title: string; text: string };

export const FIGMA_STEPS: FigmaStep[] = [
  { page: "Wireframe", title: "Wireframe First", text: "Grey boxes for every block on the page, so the order is agreed before anything looks finished." },
  { page: "Layout Grid", title: "On A Twelve-Column Grid", text: "Every block snaps to the same columns and spacing, so the page feels calm and lines up." },
  { page: "Typography", title: "The Words, Set In Type", text: "Real headlines and copy, in a type scale that reads clearly from a phone to a big screen." },
  { page: "Color", title: "Your Brand Colors", text: "Fills come from the brand palette as saved styles, so every page uses the same colors." },
  { page: "Components", title: "Built From Components", text: "Buttons and cards become components. Change one, and every copy across the site follows." },
  { page: "Imagery", title: "Real Photos In Place", text: "Product and brand photography fills the frames, cropped for each spot it appears." },
  { page: "Mobile", title: "Designed For Mobile Too", text: "The same page is laid out again for a phone, on purpose, not squeezed." },
  { page: "Prototype", title: "A Clickable Prototype", text: "Buttons are wired to their pages, so you click through the site before any code is written." },
];
