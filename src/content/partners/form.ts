// The partner application's choices, from the Partnership artboard's form.

// Who is applying, one of them or none.
export const PARTNER_ROLES = ["Agency", "Freelancer", "Consultant", "Coach Or Creator", "Past Client", "Other"] as const;

// White label: the services they want to resell, any number, and how many projects a quarter they expect.
export const PARTNER_OFFER_SERVICES = ["Brand Identity", "Website Design", "Website Development", "E-commerce", "SEO", "AEO", "AI Automation"] as const;
export const PARTNER_VOLUMES = ["1 to 2", "3 to 5", "6 to 10", "More than 10"] as const;

// Affiliate: how they will refer clients, any number.
export const PARTNER_CHANNELS = ["My Network", "My Clients", "Social Media", "Newsletter Or Blog", "Events"] as const;

// The message box's prompt for each program.
export const PARTNER_MESSAGE_PROMPT = {
  "white-label": "Tell us about your agency and the clients you work with.",
  affiliate: "Tell us who you know, or a business you already have in mind.",
} as const;

// The next steps beside the form.
export const APPLICATION_STEPS: { title: string; text: string }[] = [
  { title: "We Review Your Application", text: "And reply within one business day." },
  { title: "A Short Intro Call", text: "We agree on how we will work together." },
  { title: "You Are In", text: "Sign a short agreement and get your welcome guide, plus your NDA or your referral link." },
];
