// Runs once when the server starts. Logs settings that are wrong (by name, never their value), so the cause of a
// failing deploy is the first line of `docker logs`. It does not stop the server: the pages still serve.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { envProblems } = await import("@/env");
  const problems = envProblems();
  if (problems.length) {
    const { logger } = await import("@/lib/logger");
    logger.error("env: these settings are missing or invalid; the health check answers 503 until they are fixed", { settings: problems });
  }
}
