// AI Automation page, "Mapped, Built And Tested, Before Anything Goes Live.": the four steps, in order, with what the
// client gets from each and the approval that closes it (the last step has none: it ends live). The timeline draws
// each step's deliverable as the line reaches it; the words of those small screens are in AUTO_HOW_VISUALS, an
// example for a made-up business, marked as one under the timeline.
export type AutoHowStep = {
  id: "map" | "write" | "test" | "watch";
  n: string;
  title: string;
  text: string;
  get: string;
  // the approval between this step and the next
  gate?: string;
};

export const AUTO_HOW_STEPS: AutoHowStep[] = [
  {
    id: "map",
    n: "01",
    title: "Map",
    text: "We trace how leads reach you today and where they slip away.",
    get: "A journey map",
    gate: "You Approve The Map",
  },
  {
    id: "write",
    n: "02",
    title: "Teach And Write",
    text: "We build your business brain and write every text and email in your voice.",
    get: "Your brain and messages",
    gate: "You Approve The Brain And Wording",
  },
  {
    id: "test",
    n: "03",
    title: "Build And Test",
    text: "We connect your tools and run test leads through every path.",
    get: "A working system to try",
    gate: "You Test It Yourself",
  },
  {
    id: "watch",
    n: "04",
    title: "Launch And Watch",
    text: "We go live, watch the first weeks and adjust. Alerts tell us if a step fails.",
    get: "Documentation and training",
  },
];

export const AUTO_HOW_LIVE = "Live";
export const AUTO_HOW_NOTE = "The screens are an example for Kordal Plumbing, a made-up business.";

// What each step's small screen shows.
export const AUTO_HOW_VISUALS = {
  map: {
    sources: ["Website Form", "Phone Calls", "Facebook Ads", "Website Chat"],
    team: "Your Team",
    // the sources (by index) where leads slip away, and why
    leaks: [
      { source: 1, text: "Calls missed after 5 PM" },
      { source: 3, text: "Chats answered the next day" },
    ],
  },
  write: {
    brain: "Business Brain",
    rows: ["Services", "Prices", "Hours", "Service Areas"],
    via: "Text · New Lead",
    message: "Hi Sam, thanks for contacting Kordal Plumbing! We can come today. What time suits you?",
    voice: "In your voice",
  },
  test: {
    path: ["Form", "n8n", "HubSpot", "Text"],
    runs: ["Website form lead", "Missed call", "After-hours chat"],
    passed: "Passed",
    total: "3 of 3 paths passed",
  },
  watch: {
    live: "Live",
    period: "First weeks",
    runs: [
      { name: "Speed To Lead", count: "42 runs" },
      { name: "Missed-Call Text Back", count: "17 runs" },
    ],
    // runs a day over the first week, as bar heights out of 100
    week: [34, 46, 52, 48, 66, 74, 88],
    alert: "Alert · Calendar step failed",
    fixed: "Fixed and rerun",
  },
} as const;
