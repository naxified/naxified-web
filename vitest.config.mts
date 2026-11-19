import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Pure logic only (content, structured data, helpers). No DOM, no network.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
