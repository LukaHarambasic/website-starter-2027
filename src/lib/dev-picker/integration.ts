/**
 * Dev-only element picker. In `npm run dev` every page gets a "Pick" button
 * at the bottom: the owner points at any element, writes what should change,
 * and gets a precise note for the coding agent (source file and line, where
 * the text is written, CSS rules, image file). The note is copied to the
 * clipboard and saved to .dev-picker/picks.md, so the agent can read it.
 *
 * Nothing of this reaches the built site: the script is only injected when
 * the dev server runs.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { fileURLToPath } from "node:url";

import type { AstroIntegration, ViteUserConfig } from "astro";

import { savePick } from "./report.ts";
import { ENDPOINT, type PickPayload } from "./types.ts";

type Plugin = Extract<NonNullable<ViteUserConfig["plugins"]>[number], { name: string }>;

const MAX_BODY = 512 * 1024;

/**
 * Astro marks every element in dev with the file and line it is written in,
 * and its dev toolbar then removes those marks from the page. This runs
 * first (inline in <head>) and keeps a copy for the picker.
 */
const KEEP_SOURCES = `(() => {
  const sources = (window.__devPickerSources = new WeakMap());
  const keep = (el) => {
    const file = el.getAttribute("data-astro-source-file");
    if (file) sources.set(el, { file, loc: el.getAttribute("data-astro-source-loc") || "" });
  };
  new MutationObserver((records) => {
    for (const record of records)
      for (const node of record.addedNodes)
        if (node.nodeType === 1) {
          keep(node);
          node.querySelectorAll("[data-astro-source-file]").forEach(keep);
        }
  }).observe(document, { childList: true, subtree: true });
})();`;

const readBody = (req: IncomingMessage) =>
  new Promise<string>((resolve, reject) => {
    let body = "";
    req.on("data", (chunk: Buffer) => {
      body += chunk.toString("utf8");
      if (body.length > MAX_BODY) {
        reject(new Error("Pick too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      resolve(body);
    });
    req.on("error", reject);
  });

const send = (res: ServerResponse, status: number, data: unknown) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(data));
};

/** Only the preview page itself may write picks, never another website open in the browser. */
const sameOrigin = (req: IncomingMessage) => {
  const site = req.headers["sec-fetch-site"];
  return (site === undefined || site === "same-origin") && req.headers["content-type"] === "application/json";
};

function pickerServer(root: string): Plugin {
  return {
    name: "dev-picker",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(ENDPOINT, (req, res) => {
        void (async () => {
          try {
            if (req.method === "POST" && sameOrigin(req)) {
              const pick = JSON.parse(await readBody(req)) as PickPayload;
              send(res, 200, savePick(root, pick));
            } else {
              send(res, 405, { error: "Not allowed" });
            }
          } catch (error) {
            send(res, 500, { error: String(error) });
          }
        })();
      });
    },
  };
}

export default function devPicker(): AstroIntegration {
  return {
    name: "dev-picker",
    hooks: {
      "astro:config:setup": ({ command, config, injectScript, updateConfig }) => {
        if (command !== "dev") return;
        const root = fileURLToPath(config.root).replace(/\/$/, "");
        const client = fileURLToPath(new URL("./client.ts", import.meta.url));
        injectScript("head-inline", KEEP_SOURCES);
        injectScript("page", `import ${JSON.stringify(client)};`);
        updateConfig({ vite: { plugins: [pickerServer(root)] } });
      },
    },
  };
}
