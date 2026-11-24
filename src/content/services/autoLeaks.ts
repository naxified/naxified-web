// AI Automation page, "Most Leads Are Not Lost, They Are Left Waiting.": the six moments a lead slips away, each as
// one example lead in a week of a made-up plumbing business. The board plays the week twice: without automation
// every lead waits (its clock runs up to `wait`) and is lost (`lost`); with it, the same lead gets `reply` and ends
// `won`. `without` and `with` are the artboard's own lines for the moment.
export type AutoLeakIcon = "phone-missed" | "inbox" | "file-text" | "calendar-check" | "star" | "repeat";

export type AutoLeak = {
  id: string;
  // the moment, as the artboard names it
  moment: string;
  icon: AutoLeakIcon;
  // the example lead: what came in, and who (made-up first names)
  lead: string;
  who: string;
  without: string;
  // how long it is left waiting, in minutes, and what the clock is called
  waitLabel: string;
  wait: number;
  lost: string;
  with: string;
  // what the automation sends, and how the lead ends
  reply: string;
  won: string;
};

export const AUTO_LEAKS: AutoLeak[] = [
  {
    id: "call",
    moment: "A Missed Call",
    icon: "phone-missed",
    lead: "Missed call · 7:42 pm",
    who: "Dana R.",
    without: "The call goes to voicemail after hours, and the caller tries the next business.",
    waitLabel: "No answer",
    wait: 13 * 60 + 18,
    lost: "Called a competitor",
    with: "They get a text back right away, with a link to book.",
    reply: "Text sent in 8s · Booking link",
    won: "Booked",
  },
  {
    id: "form",
    moment: "A New Form",
    icon: "inbox",
    lead: "Website form · Blocked drain",
    who: "Marcus T.",
    without: "The inquiry waits in the inbox until someone has time.",
    waitLabel: "Unread",
    wait: 2 * 1440 + 6 * 60,
    lost: "Hired someone else",
    with: "An instant reply, and the lead saved to your CRM.",
    reply: "Replied in 40s",
    won: "Saved to CRM",
  },
  {
    id: "quote",
    moment: "A Sent Quote",
    icon: "file-text",
    lead: "Quote sent · Boiler swap",
    who: "Priya S.",
    without: "The quote goes out, and nobody follows up.",
    waitLabel: "No follow-up",
    wait: 9 * 1440,
    lost: "Took another quote",
    with: "Polite follow-ups by text and email until they answer.",
    reply: "Follow-up 2 of 3 · Day 4",
    won: "Quote accepted",
  },
  {
    id: "booked",
    moment: "A Booked Call",
    icon: "calendar-check",
    lead: "Call booked · Thu 10:30 am",
    who: "Tom W.",
    without: "The call is forgotten, and they never show up.",
    waitLabel: "No reminder",
    wait: 3 * 1440,
    lost: "Did not show up",
    with: "Reminders before the call, and a link to rebook if they miss it.",
    reply: "Reminded 24h and 1h before",
    won: "Showed up",
  },
  {
    id: "job",
    moment: "A Finished Job",
    icon: "star",
    lead: "Job done · Leak repair",
    who: "Elena K.",
    without: "A happy customer is never asked for a review.",
    waitLabel: "Never asked",
    wait: 30 * 1440,
    lost: "No review left",
    with: "A review request goes out after every job.",
    reply: "Review link sent 2h after",
    won: "Five-star review",
  },
  {
    id: "later",
    moment: "Months Later",
    icon: "repeat",
    lead: "Last job · Water heater",
    who: "Ben A.",
    without: "Past customers never hear from you again.",
    waitLabel: "No contact",
    wait: 8 * 43200,
    lost: "Booked a competitor",
    with: "Check-ins and offers that bring them back.",
    reply: "Check-in sent at 6 months",
    won: "Booked again",
  },
];
