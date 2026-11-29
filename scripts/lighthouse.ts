/**
 * Runs Lighthouse (mobile, throttled) on the built site with the Chromium that
 * Playwright installs, and fails if any score drops below the budget in
 * lighthouserc.json: 95+ performance, 100 accessibility, best practices, SEO.
 * Run after a build: npm run lighthouse
 */
import { spawnSync } from "node:child_process";

import { chromium } from "@playwright/test";

const result = spawnSync("npx", ["lhci", "autorun"], {
  stdio: "inherit",
  env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH ?? chromium.executablePath() },
});
process.exit(result.status ?? 1);
