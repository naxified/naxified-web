import { z } from "@/lib/zod";

// The report a broken page sends to /api/client-error (src/lib/clientError.ts), checked on the server.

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
