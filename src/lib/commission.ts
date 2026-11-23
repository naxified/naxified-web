// The affiliate earnings calculator's arithmetic, free of the DOM so it can be tested: what a referral earns,
// a year of them, and a month on average, at the commission rate; the money format the card shows; and how
// far along its track a slider sits, for the filled part of the track.

export type Estimate = { perReferral: number; perYear: number; perMonth: number };

export function commissionEstimate(projectValue: number, clientsPerYear: number, rate: number): Estimate {
  const perReferral = Math.max(0, projectValue) * rate;
  const perYear = perReferral * Math.max(0, clientsPerYear);
  return { perReferral, perYear, perMonth: perYear / 12 };
}

// Whole dollars with thousands separators: 7200 -> "$7,200".
export function money(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

// Where a slider's value sits between its ends, as a CSS percentage (two decimals), clamped to the track.
export function trackFill(value: number, min: number, max: number): string {
  if (max <= min) return "0%";
  const p = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return `${Number((p * 100).toFixed(2))}%`;
}
