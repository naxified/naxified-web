// The affiliate program on the Partnership artboard: the commission, the calculator's ranges, the three steps,
// the five terms and the journey from introduction to payout. These are the partner agreement's rules, so
// change them here and every place on the page follows.

// 20% of what the client pays for their first project (and of the first six monthly payments).
export const COMMISSION_RATE = 0.2;

export type Range = { min: number; max: number; step: number; start: number };

// The earnings calculator's two sliders, and where they start.
export const CALCULATOR: { projectValue: Range; clients: Range } = {
  projectValue: { min: 1000, max: 25000, step: 500, start: 6000 },
  clients: { min: 1, max: 24, step: 1, start: 6 },
};

// Refer A Client: the three steps beside the calculator.
export const AFFILIATE_STEPS: { icon: string; title: string; text: string }[] = [
  { icon: "user-plus", title: "Join For Free", text: "Apply in two minutes. Once approved, you get your own referral link and a short guide." },
  {
    icon: "link",
    title: "Share Or Introduce",
    text: "Send your link, or copy us into an email with the business owner. Either way, the client is credited to you.",
  },
  {
    icon: "wallet",
    title: "Get Paid 20%",
    text: "When your client pays for their first project, you earn 20%. We pay 30 days after their payment clears.",
  },
];

// Clear Rules, No Surprises: the headline term (with its worked example) and the four others.
export const COMMISSION_HEADLINE = {
  example: { project: "$6,000 project", earned: "$1,200 to you" },
  title: "Of The First Project",
  text: "Calculated on what your client pays, before tax and third-party costs like hosting, plugins or ad spend.",
};

export const COMMISSION_TERMS: { icon: string; title: string; text: string }[] = [
  {
    icon: "repeat",
    title: "Monthly Services Count Too",
    text: "For SEO, AEO or other monthly work, you earn 20% of your client's first six monthly payments.",
  },
  {
    icon: "timer",
    title: "90-Day Credit Window",
    text: "Your link keeps the referral yours for 90 days. An email introduction is credited to you straight away.",
  },
  { icon: "wallet", title: "Paid 30 Days After Payment", text: "Once your client's payment clears, by PayPal, Wise or bank transfer. No minimum payout." },
  {
    icon: "user-plus",
    title: "New Clients Only",
    text: "If a business is already talking to us, we tell you within one business day, so nothing is left unclear.",
  },
];

// From Introduction To Payout: the referral's four stops.
export const PAYOUT_JOURNEY: { icon: string; when: string; title: string; text: string }[] = [
  { icon: "link", when: "Day 0", title: "You Introduce", text: "Your link or an email intro" },
  { icon: "calendar-check", when: "Discovery", title: "We Talk To Them", text: "A free call, run by our team" },
  { icon: "file-text", when: "Payment", title: "They Sign And Pay", text: "Your 20% is confirmed" },
  { icon: "wallet", when: "+30 Days", title: "You Get Paid", text: "PayPal, Wise or bank transfer" },
];
