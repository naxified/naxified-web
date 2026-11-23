// Website Development page, "Every Screen, Every Page, Checked Before Launch": the eight checks every build passes
// before it goes live, each with what it covers, in the order the launch control runs them. `icon` is a symbol of the
// site's icon sprite.
export type LaunchCheck = { name: string; icon: string; items: string[] };

export const LAUNCH_CHECKS: LaunchCheck[] = [
  { name: "Every Screen Size", icon: "smartphone", items: ["Phones", "Tablets", "Desktops"] },
  { name: "Speed", icon: "gauge", items: ["Core Web Vitals", "Images", "Caching"] },
  { name: "SEO Foundations", icon: "search", items: ["Metadata", "Schema", "Sitemap"] },
  { name: "Forms And Integrations", icon: "workflow", items: ["Forms", "Bookings", "CRM", "Analytics"] },
  { name: "Accessibility Basics", icon: "hand-heart", items: ["Contrast", "Keyboard", "Alt text"] },
  { name: "Content Migration", icon: "repeat", items: ["Pages", "Media", "Redirects"] },
  { name: "CMS Setup", icon: "database", items: ["Pages", "Posts", "Collections"] },
  { name: "Training And Handover", icon: "users", items: ["Walkthrough", "Guide", "Logins"] },
];
