/**
 * Runs Lighthouse (mobile, throttled) on the built site with the Chromium that
 * Playwright installs, and fails if any score drops below the budget in
 * lighthouserc.json: 95+ performance, 100 accessibility, best practices, SEO.
 * Every content page from src/config/pages.ts is tested.
 * Run after a build: npm run lighthouse
 */
import { spawnSync } from "node:child_process";

import { chromium } from "@playwright/test";

import { pages } from "../src/config/pages.ts";

const urls = pages
  .filter((page) => page.kind === "content")
  .map((page) => `--collect.url=http://localhost${page.path}`);

const result = spawnSync("npx", ["lhci", "autorun", ...urls], {
  stdio: "inherit",
  env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH ?? chromium.executablePath() },
});
process.exit(result.status ?? 1);
