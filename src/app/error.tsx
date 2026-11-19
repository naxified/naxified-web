"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/routes";

// Last resort for a failure while rendering a page. The Home page is static, so this mostly
// guards future pages that fetch content (Sanity) at request time.
export default function RootError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-mist px-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-forest">Something went wrong.</h1>
      <p className="max-w-md text-base text-slate">The page could not load. Try again in a moment.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          className="rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald"
          type="button"
          onClick={() => retry()}
        >
          Try Again
        </button>
        <Link className="rounded-full border border-forest/15 bg-white px-6 py-3 text-sm font-medium text-forest" href={ROUTES.home}>
          Back To Home
        </Link>
      </div>
    </main>
  );
}
