import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".claude/**"]),
  {
    // Everything the server says goes through @/lib/logger, which never prints a raw error object.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/logger.ts", "src/**/*.test.{ts,tsx}"],
    rules: { "no-console": "error" },
  },
  {
    // zod comes from @/lib/zod, which sets jitless before any schema exists (needed under a CSP).
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/zod.ts"],
    rules: {
      "no-restricted-imports": ["error", { paths: [{ name: "zod", message: 'Import { z } from "@/lib/zod".' }] }],
    },
  },
]);
