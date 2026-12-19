/**
 * Turns a picked element into a Markdown note for the coding agent: where to
 * edit (markup, text, styles, image), the element itself and the page. Runs
 * in the dev server, so it can look up where a visible text is written in src/.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

import type { PickPayload, PickResponse } from "./types.ts";

const PICKS_DIR = ".dev-picker";
const PICKS_FILE = "picks.md";
const SEARCH_EXTENSIONS = [".astro", ".ts", ".md", ".mdx", ".json", ".css"];
const MAX_TEXT_MATCHES = 6;

const HEADER = `# Picks from the preview

The owner picked these elements in the local preview (the "Pick" button at the
bottom of the page). Newest last. Each pick says where to edit it; what to
change is in the owner's chat message. Delete this file once every pick is done.
`;

/* ---------- finding text in the source ---------- */

interface SourceFile {
  path: string;
  /** Content with all whitespace collapsed to single spaces. */
  flat: string;
  /** Line number of each character in `flat`. */
  lines: number[];
}

const normalize = (text: string) =>
  text
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function flatten(content: string): Pick<SourceFile, "flat" | "lines"> {
  const prepared = content.replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&");
  let flat = "";
  const lines: number[] = [];
  let line = 1;
  let gap = false;
  for (const char of prepared) {
    if (char === "\n") line++;
    if (/\s/.test(char)) {
      gap = flat.length > 0;
      continue;
    }
    if (gap) {
      flat += " ";
      lines.push(line);
      gap = false;
    }
    flat += char;
    // One entry per UTF-16 unit, so indexes into `flat` stay aligned after an emoji.
    lines.push(...Array.from({ length: char.length }, () => line));
  }
  return { flat, lines };
}

function readSources(dir: string): SourceFile[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return readSources(path);
    if (!SEARCH_EXTENSIONS.some((ext) => name.endsWith(ext))) return [];
    return [{ path, ...flatten(readFileSync(path, "utf8")) }];
  });
}

/** Shorter needle for long texts: the first ~60 characters, cut at a word. */
const headOf = (text: string) => {
  if (text.length <= 60) return text;
  const cut = text.lastIndexOf(" ", 60);
  return text.slice(0, cut > 30 ? cut : 60);
};

function findText(root: string, needles: string[]) {
  const files = readSources(join(root, "src"));
  const matches: { text: string; file: string; line: number }[] = [];
  for (const raw of needles) {
    const text = normalize(raw);
    const candidates = [...new Set([text, headOf(text)])];
    let hits = 0;
    for (const candidate of candidates) {
      for (const file of files) {
        const index = file.flat.indexOf(candidate);
        if (index < 0) continue;
        const line = file.lines[index] ?? 0;
        if (!matches.some((m) => m.file === file.path && m.line === line)) {
          matches.push({ text, file: relative(root, file.path), line });
          hits++;
        }
        if (hits >= 2) break;
      }
      if (hits) break;
    }
    if (matches.length >= MAX_TEXT_MATCHES) break;
  }
  return matches.slice(0, MAX_TEXT_MATCHES);
}

/* ---------- Markdown ---------- */

const short = (text: string, limit = 70) => (text.length > limit ? `${text.slice(0, limit - 1)}…` : text);

function renderPick(root: string, pick: PickPayload, number: number, time = new Date()): string {
  const rel = (file: string) => (file.startsWith(root) ? relative(root, file) : file);
  const { element: el } = pick;
  const out: string[] = [];
  const stamp = `${time.toISOString().slice(0, 10)} ${time.toTimeString().slice(0, 5)}`;

  out.push(`## Pick ${String(number)} · ${pick.path} · ${stamp}`, "");
  out.push("**Where to edit**");
  const [own, ...around] = pick.sources;
  if (own?.file.includes("/node_modules/")) {
    out.push(
      `- Markup: \`<${own.tag}>\` comes from a built-in component (\`${rel(own.file)}\`): edit where it is used, below.`,
    );
  } else if (own) {
    out.push(`- Markup: \`${rel(own.file)}:${String(own.line)}\` (\`<${own.tag}>\`)`);
  }
  if (around.length) out.push(`- Inside: ${around.map((s) => `\`${rel(s.file)}:${String(s.line)}\``).join(" → ")}`);
  if (!own) out.push("- Markup: no source marker (added by JavaScript or a third-party component).");
  const texts = findText(root, pick.needles);
  for (const match of texts)
    out.push(`- Text "${short(match.text)}" is written in \`${match.file}:${String(match.line)}\``);
  if (pick.needles.length && !texts.length) {
    out.push(
      "- The visible text was not found in src/ as written: it may be built from parts or come from a config value.",
    );
  }
  if (pick.image) out.push(`- Image file: \`${rel(pick.image)}\``);
  out.push("");

  if (pick.styles.length) {
    out.push("**CSS rules that apply** (later ones win)");
    for (const style of pick.styles) {
      const where = style.condition ? ` ${style.condition}` : "";
      out.push(`- \`${rel(style.file)}\`${where}: \`${style.selector} { ${style.declarations} }\``);
    }
    out.push("");
  }

  out.push("**Element**");
  out.push(`- Selector: \`${el.selector}\``);
  const meta = [`<${el.tag}>`];
  if (el.id) meta.push(`id \`${el.id}\``);
  if (el.classes.length) meta.push(`classes \`${el.classes.join(" ")}\``);
  out.push(`- ${meta.join(" · ")}`);
  if (el.attributes.length) out.push(`- Attributes: ${el.attributes.map(([k, v]) => `${k}="${v}"`).join(" ")}`);
  if (el.text) out.push(`- Text: "${el.text}"`);
  if (el.children) out.push(`- ${el.children}`);
  if (el.computed.length) out.push(`- Computed: ${el.computed.map(([k, v]) => `${k} ${v}`).join(" · ")}`);
  out.push(
    `- Box: ${String(el.box.width)}×${String(el.box.height)} px at (${String(el.box.x)}, ${String(el.box.y)}) on the page`,
    "",
  );

  out.push("**Page**");
  out.push(`- ${pick.url}${pick.title ? ` (“${pick.title}”)` : ""}`);
  const dpr = pick.viewport.dpr === 1 ? "" : ` @${String(pick.viewport.dpr)}x`;
  out.push(
    `- Window ${String(pick.viewport.width)}×${String(pick.viewport.height)}${dpr}, ${pick.colorScheme} mode`,
    "",
  );
  return out.join("\n");
}

/* ---------- the picks file ---------- */

const picksPath = (root: string) => join(root, PICKS_DIR, PICKS_FILE);

function countPicks(root: string): number {
  const path = picksPath(root);
  return existsSync(path) ? (readFileSync(path, "utf8").match(/^## Pick /gm) ?? []).length : 0;
}

export function savePick(root: string, pick: PickPayload): PickResponse {
  const path = picksPath(root);
  const number = countPicks(root) + 1;
  const markdown = renderPick(root, pick, number);
  mkdirSync(join(root, PICKS_DIR), { recursive: true });
  const before = existsSync(path) ? readFileSync(path, "utf8") : HEADER;
  writeFileSync(path, `${before.trimEnd()}\n\n${markdown}`);
  return { markdown, count: number, file: relative(root, path) };
}
