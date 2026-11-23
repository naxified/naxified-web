// The Partnership banner's two pictures, from the artboard: an example of what each program looks like from
// the partner's side. Illustrations, not real accounts.

// The white label preview: the partner's monthly report card and its sparkline (bar heights in %).
export const REPORT_EXAMPLE: { title: string; figure: string; label: string; spark: number[] } = {
  title: "Monthly SEO Report",
  figure: "+38%",
  label: "Organic visits",
  spark: [30, 42, 38, 55, 61, 72, 88],
};

export type ExampleReferral = { icon: string; service: string; source: string; status: "Paid" | "Pending"; amount: string };

// The affiliate earnings card: the year's total, the month bars (height in %; "now" is this month, "next" the
// months to come) and the three referrals behind it.
export const EARNINGS_EXAMPLE: {
  total: string;
  note: string;
  link: string;
  months: string[];
  bars: number[];
  now: number;
  referrals: ExampleReferral[];
} = {
  total: "4,240",
  note: "Commission from three referred clients this year, paid and pending.",
  link: "naxified.com/r/youragency",
  months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  bars: [18, 18, 40, 40, 40, 62, 62, 80, 80, 100, 100, 100],
  now: 9,
  referrals: [
    { icon: "code-xml", service: "Website Development", source: "Referred via your link", status: "Paid", amount: "+$1,600" },
    { icon: "palette", service: "Brand Identity Design", source: "Email introduction", status: "Paid", amount: "+$840" },
    { icon: "cart", service: "E-commerce Store", source: "Deposit received", status: "Pending", amount: "+$1,800" },
  ],
};
