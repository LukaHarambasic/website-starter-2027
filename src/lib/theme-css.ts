import { theme, type Palette } from "../config/theme.ts";
import { alpha, mix } from "./color.ts";

/** System fonts used until the brand font has loaded. */
export const fallbackStack = (category: "serif" | "sans-serif") =>
  category === "serif" ? "ui-serif,Georgia,serif" : "ui-sans-serif,system-ui,sans-serif";

const kebab = (value: string) => value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

/** Colors derived from the palette, computed here so the CSS needs no color-mix(). */
function derived(palette: Palette): Record<string, string> {
  return {
    primaryHover: mix(palette.primary, palette.text, 0.16),
    primarySoft: mix(palette.surface, palette.primary, 0.12),
    accentHover: mix(palette.accent, palette.text, 0.12),
    inverseHover: mix(palette.onSurfaceInverse, palette.surfaceInverse, 0.12),
    /* Hairlines inside the inverse band (decorative, like border). */
    inverseBorder: mix(palette.surfaceInverse, palette.onSurfaceInverse, 0.22),
    overlay: alpha(palette.text, 0.45),
    shadow: alpha(palette.text, 0.08),
    shadowStrong: alpha(palette.text, 0.18),
  };
}

function declarations(palette: Palette): string {
  return Object.entries({ ...palette, ...derived(palette) })
    .map(([token, value]) => `--color-${kebab(token)}:${value};`)
    .join("");
}

/**
 * Turns src/config/theme.ts into the CSS custom properties every component
 * uses. Dark colors apply when the visitor's system prefers dark, unless they
 * picked Light in the theme switch; or when they picked Dark.
 */
export function themeToCss(): string {
  const { light, dark } = theme.colors;
  const base = [
    `--font-family-heading:var(--font-heading),${fallbackStack(theme.fonts.heading.category)};`,
    `--font-family-body:var(--font-body),${fallbackStack(theme.fonts.body.category)};`,
    `--radius:${String(theme.radius)}rem;`,
    `--container:${String(theme.containerWidth)}rem;`,
  ].join("");

  if (!theme.darkMode) return `:root{color-scheme:light;${base}${declarations(light)}}`;

  // Light text on dark backgrounds reads better with a little more line height.
  const darkBlock = `color-scheme:dark;--leading-normal:1.65;${declarations(dark)}`;
  return [
    `:root{color-scheme:light;${base}${declarations(light)}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-color-scheme=light]){${darkBlock}}}`,
    `:root[data-color-scheme=dark]{${darkBlock}}`,
  ].join("");
}
