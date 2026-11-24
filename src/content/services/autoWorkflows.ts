// AI Automation page, "Eight Workflows, That Do The Chasing For You.": the eight workflows, in the order of the
// customer journey, each with the stage it belongs to, when it starts and what it then does. The bento shows each one
// running in miniature; the words of those small screens are in AUTO_WORKFLOW_DEMO, written for a made-up business
// (AUTO_WORKFLOW_EXAMPLE) and marked as an example under the cards.
export type AutoWorkflowId = "lead" | "call" | "ai" | "nurture" | "remind" | "invoice" | "review" | "winback";

export type AutoWorkflow = {
  id: AutoWorkflowId;
  // the journey stage, as the customer journey above numbers it
  stage: { n: string; label: string };
  title: string;
  when: string;
  then: string;
};

export const AUTO_WORKFLOWS: AutoWorkflow[] = [
  {
    id: "lead",
    stage: { n: "01", label: "Capture" },
    title: "Speed To Lead",
    when: "A form, ad or chat lead comes in.",
    then: "The lead is saved and tagged in your CRM, gets an instant reply, and your team is alerted.",
  },
  {
    id: "call",
    stage: { n: "02", label: "Reply" },
    title: "Missed-Call Text Back",
    when: "A call goes unanswered.",
    then: "The caller gets a text right away, with a link to book.",
  },
  {
    id: "ai",
    stage: { n: "02", label: "Reply" },
    title: "AI Assistant",
    when: "Someone messages your website chat, Facebook, Instagram or WhatsApp.",
    then: "It answers from your business brain, asks questions, offers the right service and books the appointment. Your team can take over at any point.",
  },
  {
    id: "nurture",
    stage: { n: "03", label: "Follow Up" },
    title: "Lead Nurture",
    when: "A lead has not booked yet.",
    then: "Helpful follow-ups by text and email, stopped the moment they reply.",
  },
  {
    id: "remind",
    stage: { n: "04", label: "Book" },
    title: "Reminders And Rebooking",
    when: "A call or visit is booked.",
    then: "Reminders before it starts, and a rebooking link if they miss it.",
  },
  {
    id: "invoice",
    stage: { n: "05", label: "Close" },
    title: "Quotes And Invoices",
    when: "A quote or invoice goes quiet.",
    then: "Reminders until the quote is answered or the invoice is paid, and your pipeline updates itself.",
  },
  {
    id: "review",
    stage: { n: "06", label: "Review" },
    title: "Review Requests",
    when: "A job is marked done.",
    then: "A thank-you message with a link to leave a Google review, and a gentle reminder if they have not left one yet.",
  },
  {
    id: "winback",
    stage: { n: "06", label: "Return" },
    title: "Win-Back Campaigns",
    when: "A customer has been quiet for months.",
    then: "A check-in or an offer that brings them back.",
  },
];

// The made-up business and customers the small screens show.
export const AUTO_WORKFLOW_EXAMPLE = {
  business: "Kordal Plumbing",
  note: "The messages are examples for Kordal Plumbing, a made-up business. Yours are written in your voice.",
};

// What each small screen says, workflow by workflow.
export const AUTO_WORKFLOW_DEMO = {
  lead: {
    source: "New Lead · Web Form",
    name: "Sam Carter",
    need: "Leaking water heater",
    // the reply goes out this many seconds after the lead comes in (the timer counts up to it)
    seconds: 8,
    reply: "Hi Sam, thanks for reaching out! We can come today. What time suits you?",
    saved: "Saved And Tagged",
    alerted: "Team Alerted",
  },
  call: {
    from: "(555) 014-2290",
    missed: "Missed Call · 2:14 PM",
    text: "Sorry we missed your call! Book a time that suits you:",
    link: "kordalplumbing.com/book",
    sent: "Sent 4 seconds later",
  },
  ai: {
    channels: ["Website Chat", "Facebook", "Instagram", "WhatsApp"],
    name: "Kordal Assistant",
    today: "Today · via WhatsApp",
    ask: "Do you fix water heaters on Saturdays?",
    answer: "Yes, Saturdays 8 AM to 2 PM. Is it leaking or not heating? I can book a visit.",
    source: "From your business brain",
    reply: "Leaking. Is 10 AM free?",
    confirm: "It is! You are booked for Saturday at 10 AM. See you then.",
    booked: "Booked · Sat 10:00 AM",
    takeOver: "Take Over",
    team: "Your team can step in",
  },
  nurture: {
    steps: [
      { day: "Day 1", via: "Text", text: "Still need a hand?" },
      { day: "Day 3", via: "Email", text: "Repair or replace?" },
    ],
    reply: "Yes please, Friday?",
    stopped: { day: "Day 6", text: "Next follow-up", state: "Stopped" },
  },
  remind: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    // the booked day (index into days) and time
    booked: 3,
    time: "9:00",
    reminder: "Reminder · Tomorrow, 9:00 AM",
    rebook: "Missed it? Rebook here",
  },
  invoice: {
    number: "Invoice #1042",
    total: "$480.00",
    reminders: ["Reminder · Day 3", "Reminder · Day 7"],
    stamp: "Paid",
    pipeline: "Pipeline updated",
  },
  review: {
    text: "Thanks for choosing Kordal Plumbing! How did we do?",
    link: "Leave A Google Review",
    done: "New 5-star review",
  },
  winback: {
    name: "Alex M.",
    quiet: "Last visit · 7 months ago",
    offer: "It has been a while, Alex! 10% off your next service.",
    back: "Booked again",
  },
} as const;
