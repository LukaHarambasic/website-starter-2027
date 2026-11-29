/**
 * Keeps the page registry honest: every page file is registered in
 * src/config/pages.ts, every registered page has a file, and the site stays
 * small (at most MAX_CONTENT_PAGES content pages). Run: npm run check:pages
 */
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { MAX_CONTENT_PAGES, pages } from "../src/config/pages.ts";

const root = "src/pages";
const files: string[] = [];
const walk = (dir: string) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".astro") || name.endsWith(".md") || name.endsWith(".mdx")) files.push(relative(root, path));
  }
};
walk(root);

const toRoute = (file: string) => {
  const route = `/${file.replace(/\.(astro|mdx?)$/, "").replace(/(^|\/)index$/, "")}`;
  return route === "/" ? "/" : `${route.replace(/\/$/, "")}/`;
};

const errors: string[] = [];
const registered = new Set<string>(pages.map((page) => page.path));
const routes = new Set(files.map(toRoute));

for (const route of routes) {
  if (!registered.has(route)) errors.push(`${route} has a page file but is missing from src/config/pages.ts.`);
}
for (const path of registered) {
  if (!routes.has(path)) errors.push(`${path} is listed in src/config/pages.ts but has no file in src/pages.`);
}

const contentPages = pages.filter((page) => page.kind === "content");
if (contentPages.length > MAX_CONTENT_PAGES) {
  errors.push(
    `${String(contentPages.length)} content pages; this template is built for at most ${String(MAX_CONTENT_PAGES)}.`,
  );
}

for (const page of pages) {
  if (page.title.length > 60)
    errors.push(`${page.path}: title is ${String(page.title.length)} characters (keep it under 60).`);
  if (page.description.length > 160)
    errors.push(`${page.path}: description is ${String(page.description.length)} characters (keep it under 160).`);
  if (page.kind === "content" && page.description.length < 70)
    errors.push(`${page.path}: description is short; aim for 70 to 160 characters.`);
}

if (errors.length > 0) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}
console.log(
  `✓ ${String(pages.length)} pages registered (${String(contentPages.length)} content pages, limit ${String(MAX_CONTENT_PAGES)}).`,
);
