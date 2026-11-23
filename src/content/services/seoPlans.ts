// SEO & AEO page, "SEO, AEO Or Both, Take What You Need.": the three ways to take the service. The plan picker shows
// one at a time, in this order, each beside a live example of where its buyers look; the logos are matched by `logos`.
export type SeoPlanLogo = "google" | "gmaps" | "openai" | "claude" | "gemini" | "perplexity";

export type SeoPlan = {
  id: "seo" | "aeo" | "both";
  // the tab: its name and what it covers, in a few words
  label: string;
  covers: string;
  logos: SeoPlanLogo[];
  title: string;
  // what buyers type or ask, or for both, what one plan covers
  lookLabel: string;
  look: string[];
  rightFor: string[];
  startWith: string;
  // the call to action under it
  next: string;
};

export const SEO_PLANS: SeoPlan[] = [
  {
    id: "seo",
    label: "SEO",
    covers: "Google Search and Maps",
    logos: ["google", "gmaps"],
    title: "Found On Google.",
    lookLabel: "Buyers Type, For Example",
    look: ["emergency plumber near me"],
    rightFor: ["Buyers find businesses like yours on Google or Maps.", "Competitors rank above you, nearby or nationwide."],
    startWith: "An SEO audit: your site, rankings and Business Profile, checked against competitors.",
    next: "Ask For Your SEO Audit",
  },
  {
    id: "aeo",
    label: "AEO",
    covers: "AI search and answers",
    logos: ["openai", "claude", "gemini", "perplexity"],
    title: "Named In AI Answers.",
    lookLabel: "Buyers Ask, For Example",
    look: ["Who is a good emergency plumber near me?"],
    rightFor: ["AI tools name your competitors, not you.", "AI describes you with old or wrong details."],
    startWith: "An AI visibility check: what ChatGPT, Claude, Gemini and Perplexity say about you today.",
    next: "Ask For Your AI Visibility Check",
  },
  {
    id: "both",
    label: "SEO & AEO",
    covers: "Everywhere, one plan",
    logos: ["google", "gmaps", "openai", "claude"],
    title: "Found Everywhere Buyers Look.",
    lookLabel: "One Plan Covers",
    look: ["Google Search", "Google Maps", "AI Answers"],
    rightFor: ["You want to be found on Google and named by AI tools.", "You want one team, one plan and one report."],
    startWith: "Both checks together: your rankings and what AI tools say, in one priority list.",
    next: "Ask For Both Checks",
  },
];

// The example business the picker's search results and AI answer show. It is made up, and marked as an example.
export const SEO_PLAN_EXAMPLE = {
  name: "Kordal Plumbing",
  initial: "K",
  site: "kordalplumbing.com",
  rating: "4.9",
  reviews: "212",
  hours: "Open 24 hours",
  // the search result's title and description
  resultTitle: "24/7 Emergency Plumber Near You | Kordal Plumbing",
  resultText: "Burst pipe or no hot water? A licensed plumber at your door within the hour, day or night. Upfront prices.",
  // the AI answer, before and after the name
  answerLead: "A good option near you is",
  answerRest: "They take emergency calls 24 hours a day, cover your area and are rated 4.9 from 212 reviews.",
  // the details the answer gets right
  facts: ["Open 24 Hours", "Phone Number", "Service Area", "Reviews"],
};
