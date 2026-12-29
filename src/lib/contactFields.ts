// What the contact and partner forms need in the browser: the limits, the check before sending, the small texts. The
// server's own check and the email are in contactForm.ts and partnerForm.ts: they use zod, which is far too heavy to
// send to every visitor of the form.

// The longest each answer may be. The forms' inputs stop there; the message says so instead (messageError), so a long
// brief that was pasted in is never cut without a word.
export const FIELD_MAX = { name: 120, email: 200, site: 200, phone: 60, message: 5000 } as const;

export const EMAIL_ERROR = "Please enter a valid email address.";
// The same rule as zod's own z.email() (contactForm.test.ts holds the two together).
const EMAIL = /^(?:[A-Za-z0-9_'+-]+\.)*[A-Za-z0-9_'+-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;
export const isEmail = (value: string) => EMAIL.test(value);

// The hidden field that catches bots: people never see it and leave it empty, bots that fill every field fill it. Its
// name and label are ones no browser or password manager autofills (the old "company" was, and a real message was then
// lost). A message with it filled is still delivered, marked as possible spam, so a real lead can never vanish.
// "company" is still read from pages opened before the rename.
export const TRAP_FIELD = "nx_hp";
export type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

export function messageError(length: number): string {
  const count = (n: number) => n.toLocaleString("en-US");
  return `Your message is ${count(length)} characters long. Please keep it under ${count(FIELD_MAX.message)}.`;
}

// The two required fields and the message's length, checked in the browser before sending, with the artboard's wording.
export function checkRequired(name: string, email: string, message = ""): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Please add your name.";
  if (!isEmail(email.trim())) errors.email = EMAIL_ERROR;
  if (message.trim().length > FIELD_MAX.message) errors.message = messageError(message.trim().length);
  return errors;
}

// The services line the form's picker shows: the first choice and how many more.
export function servicesLabel(picked: readonly string[]): string {
  if (picked.length === 0) return "Select services";
  if (picked.length === 1) return picked[0] ?? "";
  return `${picked[0]} +${picked.length - 1}`;
}

// The visitor's first name, for the thank-you, past a title ("Dr. Jane Carter" is Jane). Empty when a title is all
// there is.
export function firstName(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .find((word) => !/^(dr|mr|mrs|ms|miss|prof|professor|sir|md|engr)\.?$/i.test(word)) ?? ""
  );
}
