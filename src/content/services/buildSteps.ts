// Website Development page, "Watch A Site Get Built": the eight steps the code editor plays through as it builds the
// Kordal homepage (Kordal Coffee Roasters is a sample brand we made up to show the work), with the line the caption
// shows while each one plays.
export type BuildStep = { title: string; text: string };

export const BUILD_STEPS: BuildStep[] = [
  { title: "Set Up The Project", text: "A clean Next.js project with the folders, types and tooling every page will share." },
  { title: "The Page Frame", text: "The header and the page itself, imported once and used on every page of the site." },
  { title: "The Hero, In Real Code", text: "The approved design becomes real components, pixel for pixel, with your own words." },
  { title: "Products From A List", text: "Cards are drawn from data, so a new product is one more entry, not a new page." },
  { title: "Connected To Your CMS", text: "Products and copy come from Sanity, so your team edits them without touching code." },
  { title: "Checked On Every Screen", text: "Each page is built and tested on phones, tablets and desktops before you see it." },
  { title: "Built For Speed", text: "A production build, scored by Google Lighthouse, aiming for full marks on every page." },
  { title: "Live On Your Domain", text: "One push deploys the site to your domain, with HTTPS and every redirect in place." },
];
