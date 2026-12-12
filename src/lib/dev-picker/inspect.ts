/**
 * Reads everything useful about one element in the dev preview: a unique CSS
 * selector, its text and attributes, the source files Astro marked it with,
 * the CSS rules that style it and the original file of an image.
 *
 * Selector and text logic are adapted from plukker
 * (github.com/LukaHarambasic/plukker, MIT).
 */
import type { PickPayload } from "./types.ts";

const TEXT_LIMIT = 200;
/** Stable, human-written hooks beat class names; first present wins. */
const ANCHOR_ATTRS = ["data-testid", "data-test", "data-cy", "data-qa", "data-slot", "data-component"];
const INTERESTING_ATTRS = [
  "role",
  "aria-label",
  "aria-labelledby",
  "aria-current",
  "aria-expanded",
  "name",
  "type",
  "placeholder",
  "href",
  "src",
  "alt",
  "title",
  "for",
  "action",
  "loading",
  "data-testid",
  "data-slot",
  "data-component",
  "disabled",
  "hidden",
];
const COMPUTED_PROPS = [
  "display",
  "font-size",
  "font-weight",
  "line-height",
  "color",
  "background-color",
  "padding",
  "margin",
  "gap",
  "border-radius",
  "max-width",
];
const MAX_STYLE_RULES = 10;
const MAX_SOURCES = 6;

/* ---------- selector ---------- */

const escapeAttr = (value: string) => value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

function segmentFor(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (el.id) return `${tag}#${CSS.escape(el.id)}`;

  for (const attr of ANCHOR_ATTRS) {
    const value = el.getAttribute(attr);
    if (value) return `${tag}[${attr}="${escapeAttr(value)}"]`;
  }

  const classes = [...el.classList].slice(0, 5);
  const seg = classes.length ? `${tag}${classes.map((c) => `.${CSS.escape(c)}`).join("")}` : tag;
  const parent = el.parentElement;
  if (!parent) return seg;

  const sameTag = [...parent.children].filter((c) => c.tagName === el.tagName);
  const twin =
    sameTag.length > 1 &&
    (!classes.length ||
      sameTag.some((c) => c !== el && [...c.classList].slice(0, classes.length).join(" ") === classes.join(" ")));
  return twin ? `${seg}:nth-of-type(${String(sameTag.indexOf(el) + 1)})` : seg;
}

function selectorParts(el: Element): string[] {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node) {
    const realm = node.getRootNode();
    const segs: string[] = [];
    while (node?.getRootNode() === realm) {
      segs.unshift(segmentFor(node));
      node = node.parentElement;
    }
    parts.unshift(segs.join(" > "));
    node = realm instanceof ShadowRoot ? realm.host : null;
  }
  return parts;
}

function resolves(parts: string[], el: Element): boolean {
  let scope: Document | ShadowRoot = document;
  for (const [index, part] of parts.entries()) {
    let hits: Element[];
    try {
      hits = [...scope.querySelectorAll(part)];
    } catch {
      return false;
    }
    if (index === parts.length - 1) return hits.length === 1 && hits[0] === el;
    const root = hits.length === 1 ? hits[0]?.shadowRoot : null;
    if (!root) return false;
    scope = root;
  }
  return false;
}

/** Shortest unique selector; parts joined by ">>>" cross shadow roots. */
function buildSelector(el: Element): string {
  const parts = selectorParts(el);
  for (;;) {
    const first = parts[0] ?? "";
    if (!first.includes(" > ")) break;
    const candidate = [first.replace(/^.*?>\s*/, ""), ...parts.slice(1)];
    if (!resolves(candidate, el)) break;
    parts[0] = candidate[0] ?? "";
  }
  return parts.join(" >>> ");
}

/* ---------- text and attributes ---------- */

const truncate = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  const slice = text.slice(0, limit - 1);
  const cut = slice.lastIndexOf(" ");
  return `${cut >= limit * 0.6 ? slice.slice(0, cut) : slice}…`;
};

/** Visible lines of text; rendered line breaks become separate lines. */
function textLines(el: Element): string[] {
  const rendered = el instanceof HTMLElement ? el.innerText : "";
  const source = rendered.trim() ? rendered : el.textContent;
  return (
    source
      .split(/\n+/)
      .map((line) => line.replace(/\s+/g, " ").trim())
      // Adjacent inline elements glue together ("changed150"): re-insert the space.
      .map((line) => line.replace(/([a-zäöüß]{2})(\d)/g, "$1 $2"))
      .filter(Boolean)
  );
}

function attributes(el: Element): [string, string][] {
  return INTERESTING_ATTRS.filter((name) => el.hasAttribute(name)).map((name) => {
    const value = (el.getAttribute(name) ?? "").replace(/\s+/g, " ").trim().replace(/"/g, "'");
    return [name, truncate(value, 100)];
  });
}

function children(el: Element): string {
  const kids = [...el.children];
  if (kids.length < 2) return "";
  const counts = new Map<string, number>();
  for (const kid of kids) counts.set(kid.tagName.toLowerCase(), (counts.get(kid.tagName.toLowerCase()) ?? 0) + 1);
  const summary = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag, n]) => `${String(n)}× ${tag}`);
  return `${String(kids.length)} child elements (${summary.join(", ")})`;
}

/* ---------- source files ---------- */

declare global {
  interface Window {
    /** Filled by the inline script the picker injects into <head> (see integration.ts). */
    __devPickerSources?: WeakMap<Element, { file: string; loc: string }>;
  }
}

/** The .astro file and line:column an element is written in, if Astro marked it. */
function sourceOf(el: Element): { file: string; line: number; column: number } | null {
  const kept = window.__devPickerSources?.get(el);
  const file = kept?.file ?? el.getAttribute("data-astro-source-file");
  if (!file) return null;
  const loc = kept?.loc ?? el.getAttribute("data-astro-source-loc") ?? "";
  const [line = 0, column = 0] = loc.split(":").map(Number);
  return { file, line, column };
}

const parentAcrossShadow = (el: Element): Element | null => {
  if (el.parentElement) return el.parentElement;
  const root = el.getRootNode();
  return root instanceof ShadowRoot ? root.host : null;
};

/** Astro marks every element in dev with the .astro file and line it is written in. */
function sources(el: Element): PickPayload["sources"] {
  const found: PickPayload["sources"] = [];
  for (let node: Element | null = el; node && found.length < MAX_SOURCES; node = parentAcrossShadow(node)) {
    const source = sourceOf(node);
    if (!source || found.some((entry) => entry.file === source.file)) continue;
    found.push({ ...source, tag: node.tagName.toLowerCase() });
  }
  return found;
}

/* ---------- styles ---------- */

const sheetFile = (sheet: CSSStyleSheet): string => {
  const owner = sheet.ownerNode;
  const devId = owner instanceof Element ? owner.getAttribute("data-vite-dev-id") : null;
  return (devId ?? sheet.href ?? "inline style").replace(/\?.*$/, "");
};

function conditionOf(rule: CSSRule): string {
  if (rule instanceof CSSMediaRule) {
    const active = window.matchMedia(rule.conditionText).matches;
    return `@media ${rule.conditionText}${active ? "" : " (not active now)"}`;
  }
  if (rule instanceof CSSContainerRule) return `@container ${rule.containerName} ${rule.containerQuery}`.trim();
  if (rule instanceof CSSSupportsRule) return `@supports ${rule.conditionText}`;
  if (rule instanceof CSSLayerBlockRule) return `@layer ${rule.name}`;
  return "";
}

const isGlobalReset = (selector: string) => /^(\*|:root|html|::?[a-z-]+)(\s*,|$)/.test(selector);

function matchingRules(el: Element): PickPayload["styles"] {
  const found: PickPayload["styles"] = [];
  const visit = (rules: CSSRuleList, file: string, conditions: string[]) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        let matches = false;
        try {
          matches = el.matches(rule.selectorText);
        } catch {
          // Selectors with pseudo-elements can't be matched against an element.
        }
        if (matches && !isGlobalReset(rule.selectorText)) {
          found.push({
            file,
            selector: rule.selectorText,
            condition: conditions.filter(Boolean).join(" "),
            declarations: truncate(rule.style.cssText, 400),
          });
        }
        if (rule.cssRules.length) visit(rule.cssRules, file, conditions);
      } else if (rule instanceof CSSGroupingRule) {
        visit(rule.cssRules, file, [...conditions, conditionOf(rule)]);
      }
    }
  };
  for (const sheet of document.styleSheets) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // Cross-origin sheet.
    }
    visit(rules, sheetFile(sheet), []);
  }
  // Later rules win the cascade, so they matter most.
  return found.slice(-MAX_STYLE_RULES);
}

/* ---------- images ---------- */

/** Dev image URLs carry the original file: /_image?href=/@fs/…/src/assets/images/x.jpg */
function imageFile(el: Element): string {
  const img = el instanceof HTMLImageElement ? el : el.querySelector("img");
  if (!img) return "";
  try {
    const src = new URL(img.currentSrc || img.src, location.href);
    const href = src.searchParams.get("href") ?? src.pathname;
    return decodeURIComponent(href)
      .replace(/^\/@fs/, "")
      .replace(/\?.*$/, "");
  } catch {
    return "";
  }
}

/* ---------- everything ---------- */

export function inspect(el: Element): PickPayload {
  const rect = el.getBoundingClientRect();
  const lines = textLines(el);
  const style = getComputedStyle(el);
  const image = imageFile(el);
  // The dev image URL is long and says nothing the image file doesn't.
  const attrs = attributes(el).filter(([name]) => !(image && name === "src"));
  const needles = [
    ...lines,
    ...["alt", "aria-label", "title", "placeholder"].map((name) => el.getAttribute(name) ?? ""),
  ]
    .map((text) => text.trim())
    .filter((text, index, all) => text.length >= 3 && all.indexOf(text) === index)
    .slice(0, 8);

  return {
    url: location.href,
    path: location.pathname,
    title: document.title,
    viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1 },
    colorScheme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    element: {
      selector: buildSelector(el),
      tag: el.tagName.toLowerCase(),
      id: el.id,
      classes: [...el.classList],
      attributes: attrs,
      text: truncate(lines.join(" | "), TEXT_LIMIT),
      children: children(el),
      box: {
        x: Math.round(rect.left + window.scrollX),
        y: Math.round(rect.top + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
      computed: COMPUTED_PROPS.map((prop): [string, string] => [prop, style.getPropertyValue(prop)]).filter(
        ([, value]) => value && value !== "normal" && value !== "none" && value !== "0px",
      ),
    },
    sources: sources(el),
    styles: matchingRules(el),
    image,
    needles,
  };
}

/** Short label shown next to the highlight while hovering. */
export function describe(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const name = el.id ? `${tag}#${el.id}` : tag;
  const source = sourceOf(el);
  return source ? `${name} · ${source.file.split("/").pop() ?? ""}:${String(source.line)}` : name;
}
