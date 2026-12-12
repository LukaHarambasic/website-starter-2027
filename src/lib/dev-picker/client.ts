/**
 * The "Pick" pill at the bottom of every page in `npm run dev`. Hover to
 * highlight, ↑ ↓ to widen or narrow the selection, click to copy its exact
 * location and context for the agent (also saved to .dev-picker/picks.md).
 *
 * The pill lives in its own shadow root, so the site's CSS can't change it
 * and it never shows up in a pick. Its colors are fixed on purpose: it is a
 * tool on top of the site, not part of the design.
 */
import crosshairIcon from "@phosphor-icons/core/assets/regular/crosshair.svg?raw";

import { describe, inspect } from "./inspect.ts";
import { texts } from "./texts.ts";
import { ENDPOINT, type PickResponse } from "./types.ts";

const CSS = `
:host { all: initial; }
* { box-sizing: border-box; }
.frame, .label { position: fixed; z-index: 2147483646; pointer-events: none; display: none; }
.frame { background: rgb(59 130 246 / 0.14); outline: 2px solid #2563eb; outline-offset: -1px; }
.label {
  max-width: min(32rem, calc(100vw - 8px)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  padding: 3px 7px; border-radius: 4px; background: #111827; color: #fff;
  font: 500 12px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.dock {
  position: fixed; z-index: 2147483647; inset-inline: 0; inset-block-end: 16px;
  display: flex; flex-direction: column; align-items: center; gap: 8px; pointer-events: none;
  font: 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif; color: #f9fafb;
}
.dock > * { pointer-events: auto; }
.pill, .status {
  background: #111827; border: 1px solid #374151; box-shadow: 0 6px 24px rgb(0 0 0 / 0.25);
}
.pill { display: flex; padding: 4px; border-radius: 999px; }
[hidden] { display: none; }
.status { max-width: min(30rem, calc(100vw - 24px)); padding: 8px 12px; border-radius: 10px; }
button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 44px; min-width: 44px; padding: 0 16px; border: 0; border-radius: 999px;
  background: transparent; color: inherit; font: inherit; font-weight: 600; cursor: pointer;
}
button:hover { background: #1f2937; }
button[aria-pressed="true"] { background: #2563eb; color: #fff; }
button[aria-pressed="true"]:hover { background: #1d4ed8; }
button.icon { padding: 0; }
button:focus-visible { outline: 2px solid #93c5fd; outline-offset: 2px; }
svg { width: 20px; height: 20px; flex: none; }
`;

const TEMPLATE = `
<style>${CSS}</style>
<div class="frame"></div>
<div class="label"></div>
<div class="dock" role="region">
  <p class="status" role="status" hidden></p>
  <div class="pill">
    <button type="button" data-action="pick" aria-pressed="false" aria-keyshortcuts="Alt+P">${crosshairIcon}<span></span></button>
  </div>
</div>
`;

type Mode = "idle" | "picking";
const BLOCKED = ["mousedown", "mouseup", "pointerdown", "pointerup", "dblclick", "contextmenu", "auxclick"];

function mount() {
  if (document.querySelector("dev-picker") || navigator.webdriver) return;

  // Astro's own dev toolbar stays enabled (it makes Astro mark every element with its
  // source file and line), but its bar is hidden so the owner sees one tool, not two.
  const hideToolbar = document.createElement("style");
  hideToolbar.textContent = "astro-dev-toolbar { display: none !important; }";
  document.head.append(hideToolbar);

  const host = document.createElement("dev-picker");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = TEMPLATE;
  document.body.append(host);

  const $ = <T extends Element>(selector: string, type: new () => T): T => {
    const el = root.querySelector(selector);
    if (!(el instanceof type)) throw new Error(`dev-picker: ${selector} missing`);
    return el;
  };
  const frame = $(".frame", HTMLDivElement);
  const label = $(".label", HTMLDivElement);
  const status = $(".status", HTMLParagraphElement);
  const pickButton = $('[data-action="pick"]', HTMLButtonElement);
  const pickLabel = $('[data-action="pick"] span', HTMLSpanElement);

  $(".dock", HTMLElement).setAttribute("aria-label", texts.region);

  let mode: Mode = "idle";
  let hovered: Element | null = null;
  let current: Element | null = null;
  let trail: Element[] = [];
  let statusTimer = 0;

  /* ---------- painting ---------- */

  const paint = () => {
    if (!current?.isConnected || mode === "idle") {
      frame.style.display = "none";
      label.style.display = "none";
      return;
    }
    const r = current.getBoundingClientRect();
    Object.assign(frame.style, {
      display: "block",
      left: `${String(r.left)}px`,
      top: `${String(r.top)}px`,
      width: `${String(r.width)}px`,
      height: `${String(r.height)}px`,
    });
    label.textContent = describe(current);
    label.style.display = "block";
    const top = r.top - label.offsetHeight - 6;
    label.style.top = `${String(top < 4 ? r.bottom + 6 : top)}px`;
    label.style.left = `${String(Math.max(4, Math.min(r.left, window.innerWidth - label.offsetWidth - 4)))}px`;
  };

  const say = (message: string) => {
    status.textContent = message;
    status.hidden = false;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => (status.hidden = true), 2500);
  };

  /* ---------- targeting ---------- */

  const isOwn = (event: Event) => event.composedPath().includes(host);
  const elementAt = (event: Event) => event.composedPath().find((node): node is Element => node instanceof Element);
  const parentOf = (el: Element) => {
    const root = el.getRootNode();
    const parent = el.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
    return parent === document.documentElement ? null : parent;
  };

  const onMove = (event: MouseEvent) => {
    if (isOwn(event)) return;
    const el = elementAt(event);
    if (!el || el === hovered) return;
    hovered = current = el;
    trail = [];
    paint();
  };

  const onClick = (event: MouseEvent) => {
    if (isOwn(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    current ??= elementAt(event) ?? null;
    if (current) void copyPick(current);
  };

  const block = (event: Event) => {
    if (isOwn(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.altKey && event.code === "KeyP") {
      event.preventDefault();
      if (mode === "picking") stop();
      else start();
      return;
    }
    if (mode === "picking" && current) {
      if (event.key === "ArrowUp") {
        const parent = parentOf(current);
        if (parent) {
          trail.push(current);
          current = parent;
        }
      } else if (event.key === "ArrowDown") {
        current = trail.pop() ?? current.firstElementChild ?? current;
      } else if (event.key === "Enter") {
        void copyPick(current);
      } else if (event.key !== "Escape") {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.key === "Escape") stop();
      else if (event.key !== "Enter") paint();
    }
  };

  /* ---------- modes ---------- */

  const listen = (on: boolean) => {
    const method = on ? "addEventListener" : "removeEventListener";
    window[method]("mousemove", onMove as EventListener, true);
    window[method]("click", onClick as EventListener, true);
    for (const type of BLOCKED) window[method](type, block, true);
  };

  function setMode(next: Mode) {
    mode = next;
    pickButton.setAttribute("aria-pressed", String(next === "picking"));
    pickLabel.textContent = next === "picking" ? texts.stop : texts.pick;
    document.documentElement.style.cursor = next === "picking" ? "crosshair" : "";
    paint();
  }

  function start() {
    listen(false);
    listen(true);
    hovered = current = null;
    trail = [];
    status.hidden = true;
    setMode("picking");
  }

  function stop() {
    listen(false);
    hovered = current = null;
    setMode("idle");
    pickButton.focus();
  }

  /** Copies the element's location and context right away, and saves it for the agent. */
  async function copyPick(el: Element) {
    const payload = inspect(el);
    stop();
    const request = fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    }).then(async (res) => {
      if (!res.ok) throw new Error(String(res.status));
      return (await res.json()) as PickResponse;
    });
    const text = request.then((r) => `Picked in the preview (also saved to ${r.file}):\n\n${r.markdown}`);

    // ClipboardItem with a promise keeps the click's permission while the server answers (Safari needs this).
    let copied = true;
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": text.then((t) => new Blob([t], { type: "text/plain" })) }),
      ]);
    } catch {
      try {
        await navigator.clipboard.writeText(await text);
      } catch {
        copied = false;
      }
    }

    try {
      await request;
      say(copied ? texts.copied : texts.savedOnly);
    } catch {
      say(texts.failed);
    }
  }

  /* ---------- wiring ---------- */

  pickButton.addEventListener("click", () => {
    if (mode === "picking") stop();
    else start();
  });
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("scroll", paint, true);
  window.addEventListener("resize", paint);

  setMode("idle");
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
else mount();
