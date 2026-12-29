// What a visitor has typed in a form and not sent yet, kept for this tab only (sessionStorage, gone when the tab closes
// or the message is sent). Without it a look at the Privacy Policy or at Projects half way emptied the form (audit,
// 29 Dec). Storage can be blocked: then the form simply works as if there were no draft.

export function readDraft(key: string): Record<string, unknown> {
  try {
    const draft: unknown = JSON.parse(window.sessionStorage.getItem(key) ?? "null");
    return typeof draft === "object" && draft !== null && !Array.isArray(draft) ? (draft as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

// Null, or a draft with nothing in it, clears what was kept.
export function saveDraft(key: string, draft: Record<string, unknown> | null): void {
  try {
    if (draft && hasContent(draft)) window.sessionStorage.setItem(key, JSON.stringify(draft));
    else window.sessionStorage.removeItem(key);
  } catch {
    // no storage, no draft
  }
}

export function hasContent(draft: Record<string, unknown>): boolean {
  return Object.values(draft).some((value) => (Array.isArray(value) ? value.length > 0 : typeof value === "string" && value.trim() !== ""));
}

// The text fields a form opens with: what is already in the page wins (typed before the scripts had loaded, or filled
// in by the browser), then the draft.
export function openingFields<T extends Record<string, string>>(empty: T, inPage: Partial<Record<keyof T, string>>, draft: Record<string, unknown>): T {
  const fields = { ...empty };
  for (const key of Object.keys(empty) as (keyof T & string)[]) {
    const kept = draft[key];
    fields[key] = (inPage[key] || (typeof kept === "string" ? kept : "")) as T[typeof key];
  }
  return fields;
}

// One choice, or a list of them, from a draft, as long as the form still offers it.
export function keptChoice(choices: readonly string[], value: unknown): string {
  return typeof value === "string" && choices.includes(value) ? value : "";
}
export function keptChoices(choices: readonly string[], value: unknown): string[] {
  return Array.isArray(value) ? choices.filter((choice) => value.includes(choice)) : [];
}
