// Website Development page, "Built In The Open, Launched Without Surprises": the four steps of a build, what we do,
// what you see and the decision that is yours, in the order the multi-step panel plays them.
export type BuildStage = { name: string; weDo: string; youSee: string; youDecide: string };

export const BUILD_PROCESS: BuildStage[] = [
  {
    name: "Plan",
    weDo: "We agree the platform, pages and integrations with you.",
    youSee: "A build plan with a fixed quote.",
    youDecide: "Approve the plan and price",
  },
  {
    name: "Build",
    weDo: "We build page by page on a private staging link.",
    youSee: "The staging link, updated as we go.",
    youDecide: "Comment on any page, any time",
  },
  {
    name: "Test",
    weDo: "We check every page on phones, tablets and desktops.",
    youSee: "The launch checklist, ticked off.",
    youDecide: "Approve the site for launch",
  },
  {
    name: "Launch",
    weDo: "We go live with every redirect in place.",
    youSee: "Training and a guide you keep.",
    youDecide: "Own every account and login",
  },
];
