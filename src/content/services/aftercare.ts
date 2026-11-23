// Website Development page, "Yours On Launch Day, Supported After It": what is handed over in your name, the three
// kinds of aftercare, and a sample of the requests that come in after launch (Kordal Coffee Roasters is a sample brand
// we made up to show the work). `icon` is a symbol of the site's icon sprite.
export type HandoverItem = { name: string; icon: string; note: string };

export const HANDOVER: HandoverItem[] = [
  { name: "Domain", icon: "globe", note: "In your name" },
  { name: "Hosting", icon: "database", note: "In your name" },
  { name: "SSL Certificate", icon: "shield-check", note: "In your name" },
  { name: "CMS Admin Login", icon: "layout-template", note: "Full access" },
  { name: "Site Guide", icon: "file-text", note: "Yours to keep" },
];

export type AftercareKind = "fix" | "update" | "feature";

export const AFTERCARE_KINDS: { kind: AftercareKind; name: string; icon: string; text: string }[] = [
  { kind: "fix", name: "Fixes", icon: "shield-check", text: "Something not working as it should? We fix it." },
  { kind: "update", name: "Updates", icon: "repeat", text: "Content, design and platform changes when you need them." },
  { kind: "feature", name: "New Features", icon: "rocket", text: "New pages, sections and integrations as you grow." },
];

export const AFTERCARE_FEED: { kind: AftercareKind; title: string; done: string }[] = [
  { kind: "fix", title: "Contact form not sending", done: "Fixed in 2 hours" },
  { kind: "update", title: "New menu prices", done: "Updated same day" },
  { kind: "feature", title: "Gift card page", done: "Live this week" },
  { kind: "fix", title: "Photo not loading on iPhone", done: "Fixed in 1 hour" },
  { kind: "update", title: "Holiday opening hours", done: "Updated in 30 min" },
  { kind: "feature", title: "Online booking", done: "Live in 5 days" },
  { kind: "update", title: "New team photos", done: "Updated today" },
];
