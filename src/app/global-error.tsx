"use client";

import { useErrorRecovery } from "@/components/shared/ErrorRecovery";

// Catches a failure in the root layout itself (header, footer, the site-wide motion), which error.tsx cannot.
// It replaces the whole document, so it carries its own html, body and inline styles. Like error.tsx it reports
// the error and reloads once by itself before it shows anything.
export default function GlobalError({ error }: { error: Error & { digest?: string }; retry: () => void }) {
  const showScreen = useErrorRecovery(error, "root");

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", background: "#f2f7f4", fontFamily: "system-ui, sans-serif" }}>
        <title>Naxified</title>
        {showScreen ? (
          <main
            style={{
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              padding: 16,
              textAlign: "center",
            }}
          >
            <h1 style={{ margin: 0, fontSize: 30, color: "#0b3d2e" }}>Something went wrong.</h1>
            <p style={{ margin: 0, color: "#4a5f57" }}>The page could not load. Try again in a moment.</p>
            {/* a full page load on purpose: the app around this screen has failed, so no client navigation */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ borderRadius: 999, background: "#0b3d2e", color: "#fff", padding: "12px 24px", textDecoration: "none", fontSize: 14 }}>
              Reload
            </a>
          </main>
        ) : null}
      </body>
    </html>
  );
}
