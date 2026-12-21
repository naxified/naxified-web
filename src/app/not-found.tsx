import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

// Also what a visitor sees for pages that are designed but not built yet (Services, Projects, ...).
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-mist px-4 text-center">
      <p className="text-xs font-medium tracking-[0.16em] text-emerald uppercase">Error 404</p>
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance text-forest sm:text-5xl">
        This page is <span className="text-emerald">on its way.</span>
      </h1>
      <p className="max-w-md text-base text-slate">The page you are looking for is not here yet. Head back home, or tell us about your project.</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          prefetch={false}
          className="rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald"
          href={ROUTES.home}
        >
          Back To Home
        </Link>
        <a
          className="rounded-full border border-forest/15 bg-white px-6 py-3 text-sm font-medium text-forest transition-colors hover:border-forest/40"
          href={`${ROUTES.home}#start`}
        >
          Start A Project
        </a>
      </div>
    </main>
  );
}
