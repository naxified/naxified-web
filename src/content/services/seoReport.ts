// SEO & AEO page, "One Report A Month, In Plain English.": the tools the numbers come from, and the six questions the
// monthly report answers. The section plays them in this order: each tool sends its data to the questions listed in
// `from`, the data lands as a raw figure (`raw`, an example only, shown for a moment while it plays), and the answer
// writes itself in plain English over it. The logos are matched by `tool`.
export type ReportTool = {
  tool: "searchconsole" | "analytics" | "semrush" | "businessprofile" | "ai";
  name: string;
  text: string;
};

export type ReportQuestion = {
  question: string;
  answer: string;
  // the tools (indexes into REPORT_TOOLS) whose data answers it; none for the two the team writes itself
  from: number[];
  // what the data looks like before it is put into words: an example figure, decoration only
  raw?: string;
};

export const REPORT_TOOLS: ReportTool[] = [
  { tool: "searchconsole", name: "Google Search Console", text: "What you rank for, page by page." },
  { tool: "analytics", name: "Google Analytics", text: "Which visits become calls and form inquiries." },
  { tool: "semrush", name: "Semrush", text: "Keyword research and position tracking." },
  { tool: "businessprofile", name: "Google Business Profile", text: "Views, calls and direction requests from your profile." },
  { tool: "ai", name: "AI Answer Checks", text: "Your buyers’ questions, asked in ChatGPT, Claude, Gemini and Perplexity." },
];

export const REPORT_QUESTIONS: ReportQuestion[] = [
  {
    question: "Where Do We Rank?",
    answer: "Positions for the searches that matter to you, and how they moved.",
    from: [0, 2],
    raw: "avg_position 7.2 → 3.1",
  },
  {
    question: "Are More People Finding Us?",
    answer: "Visits from Google search, and views of your profile on Maps.",
    from: [1, 3],
    raw: "sessions +38% · views +21%",
  },
  {
    question: "Did It Bring Inquiries?",
    answer: "Calls and form inquiries that came from search.",
    from: [1, 3],
    raw: "conversions 12 · calls 7",
  },
  {
    question: "Do AI Tools Name Us?",
    answer: "What ChatGPT, Claude, Gemini and Perplexity say when buyers ask.",
    from: [4],
    raw: "ai_mentions 3/4",
  },
  { question: "What Did You Do This Month?", answer: "Every fix, new page and mention, listed.", from: [] },
  { question: "What Comes Next?", answer: "Next month’s priorities, for you to approve.", from: [] },
];
