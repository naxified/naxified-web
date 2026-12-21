import { z } from "@/lib/zod";

// The server's check of what /api/client-error receives (see clientError.ts). Kept apart from clientError.ts so
// that zod is never shipped to the browser with the error screens.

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
