// SEO & AEO page, "What We Promise, And What Nobody Can.": what the studio commits to in writing, and the claims no
// honest agency makes, each with the truth behind it. The promise card is signed off at the bottom (`SEO_PROMISE_SIGN_OFF`).
export type SeoNonPromise = { claim: string; truth: string };

export const SEO_PROMISES: string[] = [
  "A clear priority list before any work starts.",
  "Every change listed in your monthly report.",
  "Content written in your voice and approved by you before it goes live.",
  "Only methods that follow Google’s guidelines.",
  "Your website, profiles and data stay in your name.",
  "The same AI questions checked every month, so changes are easy to see.",
];

export const SEO_NON_PROMISES: SeoNonPromise[] = [
  { claim: "First place on Google.", truth: "Google decides the order, not any agency." },
  { claim: "Results in the first week.", truth: "Technical fixes can show within weeks. Content and authority take months." },
  { claim: "A set number of new customers.", truth: "Rankings bring visits. Your offer and your follow-up turn them into customers." },
  { claim: "A guaranteed mention in AI answers.", truth: "AI tools decide what they say. We make your facts clear and track what changes." },
  { claim: "Rankings that never change.", truth: "Competitors publish and Google updates. That is why the work is monthly." },
];

// The signature field under the promises: who signs, and when it is renewed.
export const SEO_PROMISE_SIGN_OFF = { signedBy: "Signed, Naxified", dateLabel: "Date", date: "Every month" };
