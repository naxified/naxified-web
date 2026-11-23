// The shape of a legal page (Privacy Policy, Terms Of Use). There is no artboard for these: LegalPage draws any
// document of this shape in the inner pages' design. These files are what Sanity will replace, so this shape is
// the future schema.

// A link inside running text. `href` is a site path (from ROUTES), a mailto:/tel: link or an outside address.
export type LegalLink = { text: string; href: string };

// Running text: plain, or plain text with links in it.
export type LegalText = string | readonly (string | LegalLink)[];

export type LegalBlock =
  // a paragraph
  | { type: "p"; text: LegalText }
  // a bulleted list
  | { type: "list"; items: readonly LegalText[] }
  // a few short titled points side by side (what we collect, your rights)
  | { type: "cards"; items: readonly { title: string; text: LegalText }[] };

export type LegalSection = {
  // the anchor the contents links to, e.g. "what-we-collect"
  id: string;
  title: string;
  // the "In plain English" callout at the top of the section, for the sections that need one
  summary?: string;
  body: readonly LegalBlock[];
};

export type LegalDocument = {
  // the page's name: the breadcrumb, the contents and the JSON-LD
  name: string;
  // the banner heading, its two lines
  title: string;
  accent: string;
  lead: string;
  // the day the text last changed: ISO for <time> and the JSON-LD, and as the page shows it
  updated: { iso: string; label: string };
  // the points worth knowing before reading on, shown above the first section
  highlights?: readonly { icon: string; title: string; text: string }[];
  sections: readonly LegalSection[];
  // the closing card: who to ask about this document
  contact: { title: string; accent: string; text: string };
  // the other legal page, offered beside the contents and at the end
  related: { name: string; href: string; text: string };
};
