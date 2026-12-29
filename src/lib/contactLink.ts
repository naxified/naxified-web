import { CONTACT_SERVICE_KEYS, CONTACT_SERVICES } from "@/content/contact/form";
import { ROUTES } from "@/lib/routes";

export type ContactServiceKey = keyof typeof CONTACT_SERVICE_KEYS;

// The contact page with the services the visitor is asking about already chosen in its form.
export function contactFor(...keys: ContactServiceKey[]): string {
  return `${ROUTES.contact}?service=${keys.join(",")}`;
}

// The services such an address names, in the form's order; anything else in it is ignored.
export function servicesAsked(search: string): string[] {
  const keys = (new URLSearchParams(search).get("service") ?? "").toLowerCase().split(",");
  const names = Object.entries(CONTACT_SERVICE_KEYS).flatMap(([key, name]) => (keys.includes(key) ? [name as string] : []));
  return CONTACT_SERVICES.filter((name) => names.includes(name));
}
