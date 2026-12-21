// The form helpers the browser runs (contact and partner forms). Kept free of zod: anything a client component
// imports is shipped to every visitor, and zod alone is about 90 KB gzipped. The server's full check of the same
// fields lives in contactForm.ts and partnerForm.ts.

// zod's own email pattern (z.email(), which the server checks), copied so the browser and the server agree without
// shipping zod; contactForm.test.ts fails if the two ever differ.
export const EMAIL = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

// The hidden field that catches bots (see trapFields in contactForm.ts). Here so the forms can name it without zod.
export const TRAP_FIELD = "nx_hp";

export type FieldErrors = Partial<Record<"name" | "email", string>>;

// The two required fields, checked in the browser before sending, with the artboard's wording.
export function checkRequired(name: string, email: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Please add your name.";
  if (!EMAIL.test(email.trim())) errors.email = "Please enter a valid email address.";
  return errors;
}

// The services line the form's picker shows: the first choice and how many more.
export function servicesLabel(picked: readonly string[]): string {
  if (picked.length === 0) return "Select services";
  if (picked.length === 1) return picked[0] ?? "";
  return `${picked[0]} +${picked.length - 1}`;
}

// The visitor's first name, for the thank-you.
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}
