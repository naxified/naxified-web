// AI Automation page, "One Journey, Automated From End To End.": where leads come from, the six stages a lead moves
// through (each with what it is for, what starts it and the workflows that run it), and the example lead the journey
// follows from her first form to her repeat booking. Icons are the site sprite's (#i-…) unless named otherwise; the
// source logos are matched by `logo`.
export type JourneyIcon =
  | "bell"
  | "calendar-check"
  | "globe"
  | "inbox"
  | "message-circle"
  | "phone"
  | "phone-missed"
  | "receipt"
  | "repeat"
  | "send"
  | "star"
  | "users"
  | "wallet"
  | "bot"
  | "zap";

export type JourneySource = {
  name: string;
  icon?: JourneyIcon;
  logo?: "gbp" | "facebook" | "whatsapp";
};

export type JourneyWorkflow = {
  name: string;
  icon: JourneyIcon;
  // an AI step (drawn dark, as the key under the journey says)
  ai?: boolean;
  // what it has done once it has run for the example lead
  result: string;
};

export type JourneyStage = {
  number: string;
  title: string;
  // what the stage is for, in one line
  line: string;
  startsWhen: string;
  workflows: JourneyWorkflow[];
  // the example lead's status once the stage has run
  status: string;
  // what the example lead sees of it, and when
  seen: { text: string; time: string; icon: JourneyIcon; stars?: boolean };
};

export const JOURNEY_SOURCES: JourneySource[] = [
  { name: "Website Forms", icon: "globe" },
  { name: "Phone Calls", icon: "phone" },
  { name: "Google Business Profile", logo: "gbp" },
  { name: "Facebook And Instagram", logo: "facebook" },
  { name: "WhatsApp", logo: "whatsapp" },
  { name: "Referrals", icon: "users" },
];

// The example lead (made up): she sends the website form on a Monday evening.
export const JOURNEY_LEAD = {
  name: "Sarah",
  initial: "S",
  // the source she comes from, an index into JOURNEY_SOURCES
  source: 0,
  status: "New form",
};

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: "01",
    title: "Capture",
    line: "No lead gets lost.",
    startsWhen: "A form, call, chat or message comes in.",
    workflows: [{ name: "Speed To Lead", icon: "zap", result: "Saved to your CRM" }],
    status: "Saved",
    seen: { text: "Sends a form after hours", time: "Mon 9:02 PM", icon: "inbox" },
  },
  {
    number: "02",
    title: "Reply",
    line: "Every lead hears back fast.",
    startsWhen: "Right after they reach out.",
    workflows: [
      { name: "Missed-Call Text Back", icon: "phone-missed", result: "Text sent in 8s" },
      { name: "AI Assistant", icon: "bot", ai: true, result: "Question answered" },
    ],
    status: "Replied in 8s",
    seen: { text: "Gets a text 8 seconds later", time: "Mon 9:02 PM", icon: "message-circle" },
  },
  {
    number: "03",
    title: "Follow Up",
    line: "Interest does not go cold.",
    startsWhen: "They have not booked yet.",
    workflows: [{ name: "Lead Nurture", icon: "message-circle", result: "Follow-up 2 of 3 sent" }],
    status: "Nurtured",
    seen: { text: "Gets a friendly nudge", time: "Wed 10:15 AM", icon: "send" },
  },
  {
    number: "04",
    title: "Book",
    line: "Calls happen, and people show up.",
    startsWhen: "They are ready to talk.",
    workflows: [{ name: "Reminders And Rebooking", icon: "calendar-check", result: "Reminder sent" }],
    status: "Booked",
    seen: { text: "Books Thursday at 10:00 AM", time: "Wed 10:16 AM", icon: "calendar-check" },
  },
  {
    number: "05",
    title: "Close",
    line: "Quotes get answered and invoices paid.",
    startsWhen: "A quote or invoice goes out.",
    workflows: [{ name: "Quotes And Invoices", icon: "receipt", result: "Invoice paid" }],
    status: "Paid",
    seen: { text: "Accepts the quote and pays online", time: "Fri 4:40 PM", icon: "wallet" },
  },
  {
    number: "06",
    title: "Review And Return",
    line: "Happy customers come back.",
    startsWhen: "The job is done.",
    workflows: [
      { name: "Review Requests", icon: "star", result: "Five-star review in" },
      { name: "Win-Back Campaigns", icon: "repeat", result: "Offer sent in spring" },
    ],
    status: "Reviewed",
    seen: { text: "Leaves a review", time: "Sat 11:20 AM", icon: "star", stars: true },
  },
];

// The way back to the start: repeat customers start the journey again.
export const JOURNEY_RETURN = {
  text: "Repeat customers start the journey again",
  status: "Booked again",
  seen: { text: "Comes back and books again", time: "6 months later", icon: "repeat" as JourneyIcon },
};
