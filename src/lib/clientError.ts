import { z } from "@/lib/zod";

// What a page that fell into its error screen reports to /api/client-error, so the cause reaches the server log
// (`docker logs`) instead of staying in one visitor's console. Short scalars only, cut to size on both ends.

export const CLIENT_ERROR_ENDPOINT = "/api/client-error";

// A page that crashes again within this long of its own automatic reload shows the error screen instead of
// reloading again, so a lasting fault can never loop.
export const AUTO_RELOAD_GAP_MS = 30_000;
export const AUTO_RELOAD_KEY = "nx-error-reload";

const text = (max: number) =>
  z
    .string()
    .max(max * 2)
    .transform((value) => value.slice(0, max));

export const clientErrorSchema = z.object({
  boundary: z.enum(["page", "root"]),
  name: text(80),
  message: text(500),
  stack: text(2000).optional(),
  digest: text(80).optional(),
  path: text(300),
  reloaded: z.boolean(),
});

export type ClientErrorReport = z.infer<typeof clientErrorSchema>;

export function describeError(error: unknown): { name: string; message: string; stack?: string; digest?: string } {
  if (error instanceof Error) {
    const digest = (error as Error & { digest?: unknown }).digest;
    return {
      name: error.name.slice(0, 80),
      message: error.message.slice(0, 500),
      stack: error.stack?.slice(0, 2000),
      digest: typeof digest === "string" ? digest.slice(0, 80) : undefined,
    };
  }
  return { name: typeof error, message: String(error).slice(0, 500) };
}

// True when the page may reload itself: it has not done so in the last AUTO_RELOAD_GAP_MS.
export function mayAutoReload(lastReloadAt: number | null, now: number): boolean {
  return lastReloadAt === null || !Number.isFinite(lastReloadAt) || now - lastReloadAt > AUTO_RELOAD_GAP_MS;
}
