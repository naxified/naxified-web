// AI Automation page, "Your AI Assistant": the business brain (what we teach the assistant, what it does with it,
// where it talks to customers) and the example conversations the live chat plays, one per tab. Every conversation is
// an example for a made-up business and says so; the assistant always works from the client's own brain.

export type BrainKnowledgeId = "services" | "hours" | "questions" | "booking" | "tone" | "handover";
export type BrainActionId = "answers" | "asks" | "calendar" | "details" | "books" | "reminder" | "offers";
export type ChannelId = "web" | "facebook" | "instagram" | "whatsapp" | "sms";

export type BrainItem<Id extends string> = { id: Id; label: string };

/** What we teach it, in the order the brain lists it. */
export const BRAIN_KNOWLEDGE: BrainItem<BrainKnowledgeId>[] = [
  { id: "services", label: "Services and prices" },
  { id: "hours", label: "Hours and service areas" },
  { id: "questions", label: "Common questions" },
  { id: "booking", label: "Booking rules" },
  { id: "tone", label: "Your tone of voice" },
  { id: "handover", label: "When to hand over" },
];

/** What it does with it. */
export const BRAIN_ACTIONS: BrainItem<BrainActionId>[] = [
  { id: "answers", label: "Answers Questions" },
  { id: "asks", label: "Asks A Question" },
  { id: "calendar", label: "Checks Your Calendar" },
  { id: "details", label: "Collects Details" },
  { id: "books", label: "Books The Appointment" },
  { id: "reminder", label: "Sets A Reminder" },
  { id: "offers", label: "Offers A Service" },
];

/** Where it talks to customers. */
export const BRAIN_CHANNELS: BrainItem<ChannelId>[] = [
  { id: "web", label: "Website Chat" },
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "sms", label: "Text Messages" },
];

export type CustomerTurn = { from: "customer"; text: string; time?: string };
export type AssistantTurn = {
  from: "assistant";
  text: string;
  /** what it looks up in the brain before it answers, in order */
  looks: BrainKnowledgeId[];
  /** what the answer does, shown as tags under it */
  does: BrainActionId[];
};
export type ChatTurn = CustomerTurn | AssistantTurn;

/** How a conversation ends: a booking on the calendar, or the chat passed to a person. */
export type ChatOutcome =
  { kind: "booking"; day: string; date: string; title: string; detail: string } | { kind: "handover"; title: string; detail: string; person: string };

export type AssistantChat = {
  id: string;
  /** the tab: the kind of business and how the chat ends */
  business: string;
  result: string;
  channel: ChannelId;
  turns: ChatTurn[];
  outcome: ChatOutcome;
  /** the line under the chat, once it ends */
  saved: string;
  note: string;
};

export const ASSISTANT_CHATS: AssistantChat[] = [
  {
    id: "cleaning",
    business: "Cleaning Company",
    result: "Books a deep clean",
    channel: "whatsapp",
    turns: [
      { from: "customer", time: "9:42 PM", text: "Hi, do you do deep cleaning for a three-bedroom house?" },
      {
        from: "assistant",
        text: "Yes, we do. A deep clean covers every room, the kitchen and the bathrooms. Which area are you in?",
        looks: ["services", "tone"],
        does: ["answers", "asks"],
      },
      { from: "customer", text: "Brooklyn. Could you come this Saturday?" },
      {
        from: "assistant",
        text: "We cover Brooklyn. Saturday has 10 AM or 2 PM open. Which suits you? I will also need your address.",
        looks: ["hours", "booking"],
        does: ["calendar", "details"],
      },
      { from: "customer", text: "2 PM, please. 24 Oak Street." },
      {
        from: "assistant",
        text: "You are booked for Saturday at 2 PM. I will send a reminder the day before. Would you like inside-oven cleaning added to the visit?",
        looks: ["booking", "services"],
        does: ["books", "reminder", "offers"],
      },
    ],
    outcome: { kind: "booking", day: "Sat", date: "2:00 PM", title: "Deep clean, three bedrooms", detail: "24 Oak Street, Brooklyn" },
    saved: "Booking saved to your calendar and CRM",
    note: "An example for a cleaning business. Your assistant uses your own services, areas and calendar.",
  },
  {
    id: "plumbing",
    business: "Plumber",
    result: "Books an emergency visit",
    channel: "web",
    turns: [
      { from: "customer", time: "11:08 PM", text: "Water is coming through my kitchen ceiling. Can someone come tonight?" },
      {
        from: "assistant",
        text: "Sorry, that sounds stressful. If you can, turn off the main water valve, often under the kitchen sink. We do take emergency calls tonight. What is your zip code?",
        looks: ["questions", "hours", "tone"],
        does: ["answers", "asks"],
      },
      { from: "customer", text: "Done, it's off. I'm in 11215." },
      {
        from: "assistant",
        text: "Thank you. 11215 is in our area. Our on-call plumber can be with you between 12:00 and 12:30 AM. Can I take your name and address?",
        looks: ["hours", "booking"],
        does: ["calendar", "details"],
      },
      { from: "customer", text: "Dana Ruiz, 8 Garfield Place." },
      {
        from: "assistant",
        text: "You are booked, Dana. Your plumber's name and number will come by text in a minute.",
        looks: ["booking"],
        does: ["books"],
      },
    ],
    outcome: { kind: "booking", day: "Tonight", date: "12:00 AM", title: "Emergency call-out, ceiling leak", detail: "8 Garfield Place, 11215" },
    saved: "Booking saved and your on-call plumber alerted",
    note: "An example for a plumber. Your assistant uses your own call-out rules and service areas.",
  },
  {
    id: "salon",
    business: "Hair Salon",
    result: "Hands over to your team",
    channel: "instagram",
    turns: [
      { from: "customer", time: "Sun 8:30 PM", text: "Hi! I tried a box dye and it went orange. Can you fix it before Friday?" },
      {
        from: "assistant",
        text: "Oh no, we see this a lot, and it can usually be fixed. A colour correction needs a quick look from one of our stylists first. Can I take your name and number?",
        looks: ["services", "questions", "handover"],
        does: ["answers", "details"],
      },
      { from: "customer", text: "Mia, (347) 555-0182." },
      {
        from: "assistant",
        text: "Thanks, Mia. I have passed your chat to Jess, our colour specialist. She will message you first thing tomorrow.",
        looks: ["handover", "tone"],
        does: ["details"],
      },
    ],
    outcome: { kind: "handover", title: "Sent to your team", detail: "Colour correction before Friday, from Mia", person: "Jess, colour specialist" },
    saved: "Chat and details saved to your CRM",
    note: "An example for a salon. Your assistant hands over whatever your rules say a person should handle.",
  },
];
