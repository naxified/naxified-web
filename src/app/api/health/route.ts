import { envProblems } from "@/env";

// Health probe for the Docker HEALTHCHECK and the deploy, which waits for "healthy". Besides answering, it checks the
// server's settings (src/env.ts): a bad .env makes it answer 503, so the deploy reports the fault at once instead of
// the contact form failing for visitors. Says only which settings are wrong, never their values.
export const dynamic = "force-dynamic";

export function GET() {
  const problems = envProblems();
  if (problems.length) return Response.json({ status: "error", settings: problems }, { status: 503 });
  return Response.json({ status: "ok" });
}
