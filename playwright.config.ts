import { defineConfig, devices } from "@playwright/test";

const browserExecutable = process.env.FOG_TEST_BROWSER_PATH;

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: false,
  // Shader linking and the first readback on a CPU renderer can occupy
  // several seconds before control returns to the browser. Explicit
  // deadlines on individual interactions still take precedence.
  timeout: process.env.CI ? 60_000 : 30_000,
  expect: { timeout: process.env.CI ? 15_000 : 5_000 },
  // Shared CI browser-rendering resources must not make unrelated scenarios
  // compete for one test's 90-second action budget. Keep local defaults.
  workers: process.env.CI ? 1 : undefined,
  forbidOnly: true,
  retries: 0,
  reporter: "line",
  use: {
    baseURL: "http://127.0.0.1:4174",
    colorScheme: "dark",
    contextOptions: { reducedMotion: "reduce" },
    launchOptions: browserExecutable ? {
      executablePath: browserExecutable,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    } : undefined,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4174 --strictPort",
    url: "http://127.0.0.1:4174",
    reuseExistingServer: false,
    timeout: 30_000,
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 320, height: 800 } } },
  ],
});
