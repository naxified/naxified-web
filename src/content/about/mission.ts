// The About page's mission and vision, each a statement whose second half is muted, and the four promises.
export type Statement = { number: string; label: string; lead: string; rest: string };

export const MISSION: Statement = {
  number: "01",
  label: "Our Mission",
  lead: "Give growing businesses one team for their brand, website, search and automation,",
  rest: "so every part works together and keeps bringing in clients.",
};

export const VISION: Statement = {
  number: "02",
  label: "Our Vision",
  lead: "To be the partner businesses trust with their whole online presence,",
  rest: "from the first impression to the next stage of growth.",
};

// each with the sprite icon its card shows
export const PROMISES: { title: string; text: string; icon: string }[] = [
  { title: "A Direct Line To Habib", text: "Since 2020 the founder has been the direct contact on every project.", icon: "phone" },
  { title: "You Own Everything", text: "Your domain, website, brand files, content and accounts stay yours.", icon: "shield-check" },
  { title: "Tested Before Launch", text: "Every form, page and automation checked on real devices first.", icon: "badge-check" },
  { title: "Reporting You Can Read", text: "Plain-English updates on what we did, what moved and what comes next.", icon: "file-text" },
];
