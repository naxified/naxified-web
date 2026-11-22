// Brand Identity page, "Everything Your Brand Needs To Work": the eight parts of a brand identity, in the order the
// design desk draws them for Kordal Coffee Roasters (a sample brand we made up to show the work).
export type BrandPart = { title: string; text: string };

export const BRAND_PARTS: BrandPart[] = [
  { title: "Brand Strategy", text: "Your audience, competitors and what makes you different, written as one positioning sentence." },
  { title: "Logo Suite", text: "Primary, stacked, symbol and one-color versions, tested from a sign to a browser tab." },
  { title: "Color System", text: "A palette where every color has a job, with contrast-checked pairings." },
  { title: "Typography", text: "A licensed type pairing with a clear scale for headings and text." },
  { title: "Brand Voice", text: "How you sound, with words to use and words to avoid." },
  { title: "Graphic Elements", text: "Patterns and shapes that make you recognizable without the logo." },
  { title: "Brand Guidelines", text: "A guide that printers, designers and developers can follow without asking." },
  { title: "Launch Files", text: "Social kit, business cards and email signature, ready on day one." },
];

// Kordal's palette, as the desk lays it out on the pad: each colour's name, its value and its job.
export type BrandColor = { name: string; hex: string; job: string };

export const KORDAL_PALETTE: BrandColor[] = [
  { name: "Roast", hex: "#2B1810", job: "Text" },
  { name: "Terracotta", hex: "#B4572E", job: "Brand" },
  { name: "Kraft", hex: "#C9A47A", job: "Packs" },
  { name: "Oat", hex: "#EADFCB", job: "Panels" },
  { name: "Cream", hex: "#F7F1E6", job: "Ground" },
];
