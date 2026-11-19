import { serializeJsonLd } from "@/lib/jsonLd";

type JsonLdProps = { data: unknown };

// Structured data for search engines, rendered on the server into the page HTML.
export function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
