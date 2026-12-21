import Link from "next/link";
import type { LegalLink, LegalText } from "@/content/legal/types";

// A link inside the legal text: a page of this site through next/link, an email or phone link as it is, and
// any other site in a new tab, said so for screen readers.
function TextLink({ link }: { link: LegalLink }) {
  if (link.href.startsWith("/"))
    return (
      <Link prefetch={false} href={link.href}>
        {link.text}
      </Link>
    );
  if (/^(mailto|tel):/.test(link.href)) return <a href={link.href}>{link.text}</a>;
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.text}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Running text from src/content/legal: plain, or with links in it.
export function RichText({ text }: { text: LegalText }) {
  if (typeof text === "string") return text;
  return text.map((part, i) => (typeof part === "string" ? part : <TextLink key={i} link={part} />));
}
