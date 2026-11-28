import { defineConfig, devices } from "@playwright/test";

const PORT = 3101;
const baseURL = `http://localhost:${PORT}`;

/**
 * Regression harness for prebuilt production artifacts. The build is expected
 * to have been produced separately with SINALIZA_EXPLORE_LAUNCHED=true, while
 * this server intentionally starts without that variable to reproduce the
 * build-time/runtime split used by manually prebuilt preview deployments.
 */
export default defineConfig({
  testDir: "./e2e-prod",
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `env -u SINALIZA_EXPLORE_LAUNCHED npm run start -- -p ${PORT}`,
    url: baseURL,
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
