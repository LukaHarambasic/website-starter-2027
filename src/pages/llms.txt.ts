import type { APIRoute } from "astro";

import { pages } from "../config/pages.ts";
import { site } from "../config/site.ts";
import { absoluteUrl } from "../lib/urls.ts";

/**
 * llms.txt (https://llmstxt.org): a plain-text overview of the site for AI
 * assistants and answer engines. Generated from site.ts and pages.ts.
 */
export const GET: APIRoute = () => {
  const { contact } = site;
  const content = pages.filter((page) => page.kind === "content");
  const legal = pages.filter((page) => page.kind === "legal");
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Location: ${contact.address.street}, ${contact.address.postalCode} ${contact.address.city}`,
    `- Area served: ${site.areaServed.join(", ")}`,
    `- Phone: ${contact.phone}`,
    `- Email: ${contact.email}`,
    `- Opening hours: ${contact.openingHours.map((hours) => `${hours.label} ${hours.opens}-${hours.closes}`).join(", ")}`,
    `- Founded: ${String(site.foundingYear)}`,
    "",
    "## Pages",
    "",
    ...content.map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`),
    "",
    "## Optional",
    "",
    ...legal.map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
