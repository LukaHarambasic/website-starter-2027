/**
 * Verifies that every text/background pair of the theme meets WCAG 2.2 AA
 * (4.5:1 for text, 3:1 for control edges and large text) in light and dark
 * mode. Run: npm run check:contrast
 */
import { theme, type ColorToken } from "../src/config/theme.ts";
import { contrast, mix } from "../src/lib/color.ts";

type Derived = "primaryHover" | "primarySoft";
type Pair = [foreground: ColorToken | Derived, background: ColorToken | Derived, minimum: number, usage: string];

const pairs: Pair[] = [
  ["text", "bg", 4.5, "body text"],
  ["text", "surface", 4.5, "text on cards"],
  ["text", "surfaceMuted", 4.5, "text on muted sections"],
  ["textMuted", "bg", 4.5, "secondary text"],
  ["textMuted", "surface", 4.5, "secondary text on cards"],
  ["textMuted", "surfaceMuted", 4.5, "secondary text on muted sections"],
  ["primary", "bg", 4.5, "links"],
  ["primary", "surface", 4.5, "links on cards"],
  ["primary", "surfaceMuted", 4.5, "links on muted sections"],
  ["primary", "primarySoft", 4.5, "icon badges, hero eyebrow"],
  ["onPrimary", "primary", 4.5, "primary buttons"],
  ["onPrimary", "primaryHover", 4.5, "primary buttons (hover)"],
  ["onAccent", "accent", 4.5, "accent buttons, badges"],
  ["onSurfaceInverse", "surfaceInverse", 4.5, "inverse band text"],
  ["accent", "surfaceInverse", 4.5, "links and eyebrows in the inverse band"],
  ["borderStrong", "bg", 3, "input borders"],
  ["borderStrong", "surface", 3, "input borders on cards"],
  ["danger", "surface", 4.5, "error messages"],
  ["primary", "bg", 3, "focus ring"],
];

let failures = 0;
const modes = theme.darkMode ? (["light", "dark"] as const) : (["light"] as const);

for (const mode of modes) {
  const palette = theme.colors[mode];
  const resolve = (token: Pair[0]) => {
    if (token === "primaryHover") return mix(palette.primary, palette.text, 0.16);
    if (token === "primarySoft") return mix(palette.surface, palette.primary, 0.12);
    return palette[token];
  };
  console.log(`\n${mode} mode`);
  for (const [fg, bg, minimum, usage] of pairs) {
    const ratio = contrast(resolve(fg), resolve(bg));
    const ok = ratio >= minimum;
    if (!ok) failures++;
    console.log(
      `  ${ok ? "ok  " : "FAIL"} ${ratio.toFixed(2).padStart(5)}:1 (needs ${String(minimum)}) ${fg} on ${bg}: ${usage}`,
    );
  }
}

if (failures > 0) {
  console.error(`\n${String(failures)} color pair(s) are too low in contrast. Adjust src/config/theme.ts.`);
  process.exit(1);
}
console.log("\nAll color pairs pass WCAG 2.2 AA.");
