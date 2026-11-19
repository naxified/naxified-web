// Paging a list: how many pages it has, which page a requested number lands on, and which slice of the list
// that page shows. Pages are numbered from 1, like the buttons the visitor sees.

export function pageCount(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage));
}

// Any number (or NaN) becomes a page that exists.
export function clampPage(page: number, count: number): number {
  if (!Number.isFinite(page)) return 1;
  return Math.min(Math.max(1, Math.floor(page)), Math.max(1, count));
}

// The [start, end) indexes of the items on `page`.
export function pageSlice(page: number, perPage: number, total: number): [number, number] {
  const start = (clampPage(page, pageCount(total, perPage)) - 1) * perPage;
  return [start, Math.min(total, start + perPage)];
}
