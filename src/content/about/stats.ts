// The record in four numbers, shown in the About banner. `from` is where the count starts (a year counts up
// from a nearby year, not from zero); `plus` marks an "at least" figure.
export type Stat = { value: number; from: number; plus?: boolean; label: string };

export const ABOUT_STATS: Stat[] = [
  { value: 2020, from: 2000, label: "The year we started" },
  { value: 6, from: 0, label: "Countries with Naxified clients" },
  { value: 130, from: 0, plus: true, label: "Five-star client reviews" },
  { value: 250, from: 0, plus: true, label: "Projects delivered" },
];
