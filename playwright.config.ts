import { defineConfig } from "@playwright/test";

const baseURL = process.env.E2E_URL || "http://127.0.0.1:43219/lacrei-saude/";

export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  use: { baseURL, channel: process.env.E2E_CHANNEL, trace: "retain-on-failure" },
  globalSetup: process.env.E2E_URL ? undefined : "./e2e/servidor.mjs",
});
