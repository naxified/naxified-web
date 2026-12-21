"use client";

import Link from "next/link";
import { useErrorRecovery } from "@/components/shared/ErrorRecovery";
import { ROUTES } from "@/lib/routes";

// Last resort for a failure while rendering a page. It first reports the error and reloads the page once by
// itself (useErrorRecovery), so a visitor only sees this screen when the page breaks again right after.
export default function RootError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const showScreen = useErrorRecovery(error, "page");
  if (!showScreen) return <main className="min-h-screen bg-mist" aria-busy="true" />;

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
        <Link prefetch={false} className="rounded-full border border-forest/15 bg-white px-6 py-3 text-sm font-medium text-forest" href={ROUTES.home}>
          Back To Home
        </Link>
      </div>
    </main>
  );
}
