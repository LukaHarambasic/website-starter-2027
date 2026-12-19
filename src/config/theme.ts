/**
 * The brand theme. This is the only place where colors, fonts, corner radius
 * and spacing are decided. Components never use raw color values; they use
 * the CSS variables generated from this file (see src/lib/theme-css.ts).
 *
 * Colors must be 6-digit hex. `npm run check:contrast` verifies that every
 * text/background pair passes WCAG 2.2 AA in both light and dark mode.
 *
 * Agents: the `brand-onboarding` skill changes this file with the owner.
 */
export interface Palette {
  /** Page background. */
  bg: string;
  /** Cards, header, inputs. */
  surface: string;
  /** Alternating section background, subtle fills. */
  surfaceMuted: string;
  /** Bold brand band, e.g. the closing call to action. Usually dark in both modes. */
  surfaceInverse: string;
  onSurfaceInverse: string;
  /** Body text. */
  text: string;
  /** Secondary text. Must still reach 4.5:1 on bg and surface. */
  textMuted: string;
  /** Hairlines and dividers (decorative, no contrast requirement). */
  border: string;
  /** Input outlines and other control edges (3:1 against bg). */
  borderStrong: string;
  /** Main brand color: primary buttons, links, focus ring. */
  primary: string;
  onPrimary: string;
  /** Secondary brand color: highlights, badges, illustrations. */
  accent: string;
  onAccent: string;
  danger: string;
  success: string;
}

export const theme = {
  colors: {
    light: {
      bg: "#f9faf8",
      surface: "#ffffff",
      surfaceMuted: "#edf2ee",
      surfaceInverse: "#13281c",
      onSurfaceInverse: "#f4f7f2",
      text: "#17201b",
      textMuted: "#4a5550",
      border: "#dce2dd",
      borderStrong: "#7a837e",
      primary: "#1b5e3b",
      onPrimary: "#ffffff",
      accent: "#f2b100",
      onAccent: "#1c1500",
      danger: "#b42318",
      success: "#1b6e3f",
    },
    dark: {
      bg: "#0e1411",
      surface: "#151d19",
      surfaceMuted: "#1b2520",
      surfaceInverse: "#1c3a29",
      onSurfaceInverse: "#f4f7f2",
      text: "#eef2ee",
      textMuted: "#a8b4ac",
      border: "#29352f",
      borderStrong: "#6e7c74",
      primary: "#7fd4a2",
      onPrimary: "#0a1f12",
      accent: "#f5bd2a",
      onAccent: "#1c1500",
      danger: "#ff8a80",
      success: "#7fd4a2",
    },
  } satisfies Record<"light" | "dark", Palette>,

  /**
   * true: dark mode follows the visitor's system setting (there is no switch
   * on the page). false: the site is always light; only when BRAND.md records
   * why the brand must be light-only.
   */
  darkMode: true as boolean,

  /**
   * The two fonts, from Fontsource (fontsource.org). This is the only place
   * to change them: the site (astro.config.ts), the social images and the
   * logo wordmark script all read from here. To switch a font:
   *   npm install @fontsource-variable/<package> @fontsource/<package>
   * then set `name`, `package`, `weights` (the range of the variable font, see
   * its Fontsource page) and `category` ("serif" or "sans-serif", for the
   * fallback while the font loads), and uninstall the old packages.
   */
  fonts: {
    heading: { name: "Archivo", package: "archivo", weights: "100 900", category: "sans-serif" },
    body: {
      name: "Atkinson Hyperlegible Next",
      package: "atkinson-hyperlegible-next",
      weights: "200 800",
      category: "sans-serif",
    },
  },

  /** Corner radius in rem: 0 for sharp, 0.5 for soft, 1.5 for very round. */
  radius: 0.75,

  /** Max content width in rem. */
  containerWidth: 76,
} as const;

export type ColorToken = keyof Palette;
