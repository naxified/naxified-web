import { defineConfig, devices } from "@playwright/test";

// End-to-end tests drive the production build. Start it first:
//   pnpm build && PORT=3200 pnpm start
// or point E2E_BASE_URL at any running copy (a preview deploy, the VPS).
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  expect: { timeout: 10_000 },
  // one retry on CI only: a slow runner can miss a timing window; locally a failure shows at once
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3200",
    trace: "retain-on-failure",
  },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
});
