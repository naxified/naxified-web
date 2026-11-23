// Two Programs, Compared In One Minute: the comparison table on the Partnership artboard, row by row. A cell is
// its text, with an optional bold lead ("Your margin" on every project); `free` draws the check and "Free".
export type CompareCell = { text: string; strong?: string; free?: boolean };

export type CompareRow = {
  label: string;
  whiteLabel: CompareCell;
  affiliate: CompareCell;
  // the row the table highlights (what each program earns)
  highlight?: boolean;
};

export const PROGRAM_COMPARISON: CompareRow[] = [
  {
    label: "Best For",
    whiteLabel: { text: "Agencies, freelancers and consultants who sell to clients" },
    affiliate: { text: "Anyone who knows a business that needs our services" },
  },
  {
    label: "Who Owns The Client",
    whiteLabel: { text: "You do. We never contact your clients" },
    affiliate: { text: "We do. You are credited for the introduction" },
  },
  {
    label: "Whose Brand",
    whiteLabel: { text: "Yours, on every file, report and email" },
    affiliate: { text: "Naxified" },
  },
  {
    label: "Who Sets The Price",
    whiteLabel: { text: "You. Buy at partner rates and sell at your own" },
    affiliate: { text: "We quote your client directly" },
  },
  {
    label: "Your Role",
    whiteLabel: { text: "Sell, manage the client and present the work" },
    affiliate: { text: "Make the introduction, then step back" },
  },
  {
    label: "What You Earn",
    whiteLabel: { strong: "Your margin", text: "on every project" },
    affiliate: { strong: "20%", text: "of the first project" },
    highlight: true,
  },
  {
    label: "When You Are Paid",
    whiteLabel: { text: "Your client pays you, on your terms" },
    affiliate: { text: "30 days after your client pays us" },
  },
  {
    label: "Cost To Join",
    whiteLabel: { text: "Free", free: true },
    affiliate: { text: "Free", free: true },
  },
];
