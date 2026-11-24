// AI Automation page, "Inside A Workflow": the four parts every workflow is built from, and one example workflow,
// New Lead Follow-Up, with two example runs through it: one lead replies and books, the other does not reply and
// gets a call and a follow-up. Each node says what it did in each run (its output and its line in the run log). The
// leads and times are made up and marked as an example on the page.

export type PartKind = "trigger" | "action" | "wait" | "condition";

export type WorkflowPart = { kind: PartKind; num: string; name: string; text: string; icon: string };

export const WORKFLOW_PARTS: WorkflowPart[] = [
  { kind: "trigger", num: "01", name: "Trigger", icon: "i-zap", text: "The event that starts it. A form is sent, a call is missed, a booking is made." },
  { kind: "action", num: "02", name: "Action", icon: "i-send", text: "What happens next. A text, an email, a task for your team or a CRM update." },
  { kind: "wait", num: "03", name: "Wait", icon: "i-clock", text: "A pause before the next step. Ten minutes, one day, or until they reply." },
  {
    kind: "condition",
    num: "04",
    name: "Condition",
    icon: "i-git-branch",
    text: "A fork in the road. Did they reply? Did they book? Each answer gets its own path.",
  },
];

export const WORKFLOW_CHAINED = {
  label: "Chained Together",
  text: "One workflow can start the next. Linked together, they run the whole journey, from the first message to the repeat booking.",
};

export type NodeId = "form" | "text" | "wait" | "replied" | "link" | "alert" | "call" | "day" | "follow";

export type WorkflowNode = { id: NodeId; kind: PartKind; icon: string; title: string; branch?: "yes" | "no" };

export const WORKFLOW: { name: string; note: string; nodes: WorkflowNode[] } = {
  name: "New Lead Follow-Up",
  note: "An example. Your workflows follow how your business runs.",
  nodes: [
    { id: "form", kind: "trigger", icon: "i-zap", title: "A new form is submitted" },
    { id: "text", kind: "action", icon: "i-send", title: "Send an instant text and email" },
    { id: "wait", kind: "wait", icon: "i-clock", title: "Wait up to one hour for a reply" },
    { id: "replied", kind: "condition", icon: "i-git-branch", title: "Did they reply?" },
    { id: "link", kind: "action", icon: "i-calendar-check", title: "Send the booking link", branch: "yes" },
    { id: "alert", kind: "action", icon: "i-bell", title: "Alert your team", branch: "yes" },
    { id: "call", kind: "action", icon: "i-phone", title: "Ask your team to call", branch: "no" },
    { id: "day", kind: "wait", icon: "i-clock", title: "Wait one day", branch: "no" },
    { id: "follow", kind: "action", icon: "i-message-circle", title: "Send a friendly follow-up", branch: "no" },
  ],
};

/** What one node did in a run: its output on the canvas, and its time and line in the run log. */
export type NodeResult = { out: string; time: string; log: string };

export type WorkflowRun = {
  id: string;
  /** the tab */
  label: string;
  lead: string;
  /** the nodes the run passes through, in order, and what each did */
  steps: { node: NodeId; result: NodeResult }[];
  /** the run log's last line */
  finish: { time: string; log: string };
};

export const WORKFLOW_RUNS: WorkflowRun[] = [
  {
    id: "replies",
    label: "Run 1",
    lead: "Sam replies",
    steps: [
      { node: "form", result: { out: "Form received from Sam Carter", time: "21:42:07", log: "form received · Sam Carter · website" } },
      { node: "text", result: { out: "Text and email sent in 8s", time: "21:42:15", log: "text + email sent in 8s" } },
      { node: "wait", result: { out: "Reply after 14 min", time: "21:56:31", log: "reply received after 14 min" } },
      { node: "replied", result: { out: "Yes, Sam replied", time: "21:56:31", log: "replied = yes → yes path" } },
      { node: "link", result: { out: "Booked Thu 10:00 AM", time: "22:03:10", log: "booking link sent · Thu 10:00 AM booked" } },
      { node: "alert", result: { out: "Owner notified on WhatsApp", time: "22:03:11", log: "team alerted · new booking · Sam Carter" } },
    ],
    finish: { time: "22:03:11", log: "run finished · 6 steps · nothing missed" },
  },
  {
    id: "silent",
    label: "Run 2",
    lead: "No reply",
    steps: [
      { node: "form", result: { out: "Form received from Priya Shah", time: "14:20:42", log: "form received · Priya Shah · website" } },
      { node: "text", result: { out: "Text and email sent in 6s", time: "14:20:48", log: "text + email sent in 6s" } },
      { node: "wait", result: { out: "No reply after 1 hour", time: "15:20:48", log: "no reply after 1 hour" } },
      { node: "replied", result: { out: "No reply yet", time: "15:20:48", log: "replied = no → no path" } },
      { node: "call", result: { out: "Call task for Alex, due today", time: "15:20:49", log: "call task created · Alex · due today" } },
      { node: "day", result: { out: "Picked up next day, 10:00 AM", time: "10:00:00", log: "waited one day · resumed" } },
      { node: "follow", result: { out: "Friendly follow-up sent", time: "10:00:02", log: "follow-up text sent · Priya Shah" } },
    ],
    finish: { time: "10:00:02", log: "run finished · 7 steps · lead kept warm" },
  },
];
