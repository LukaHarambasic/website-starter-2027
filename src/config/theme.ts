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
      bg: "#ffffff",
      surface: "#ffffff",
      surfaceMuted: "#eeeeee",
      surfaceInverse: "#ca111a",
      onSurfaceInverse: "#ffffff",
      text: "#111111",
      textMuted: "#4a4a4a",
      border: "#dddddd",
      borderStrong: "#7a7a7a",
      primary: "#ca111a",
      onPrimary: "#ffffff",
      accent: "#ffffff",
      onAccent: "#ca111a",
      danger: "#b42318",
      success: "#1d6b45",
    },
    dark: {
      bg: "#121212",
      surface: "#1b1b1b",
      surfaceMuted: "#222222",
      surfaceInverse: "#8f0c12",
      onSurfaceInverse: "#ffffff",
      text: "#f0f0f0",
      textMuted: "#b0b0b0",
      border: "#2e2e2e",
      borderStrong: "#787878",
      primary: "#ff5a5a",
      onPrimary: "#140000",
      accent: "#ffffff",
      onAccent: "#8f0c12",
      danger: "#ff8a80",
      success: "#7fd4a2",
    },
  } satisfies Record<"light" | "dark", Palette>,

  /**
   * true: dark mode follows the visitor's system setting and the footer shows
   * false: the site is always light.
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
    heading: { name: "Roboto", package: "roboto", weights: "100 900", category: "sans-serif" },
    body: { name: "Roboto", package: "roboto", weights: "100 900", category: "sans-serif" },
  },

  /** Corner radius in rem: 0 for sharp, 0.5 for soft, 1.5 for very round. */
  radius: 0.375,

  /** Max content width in rem. */
  containerWidth: 76,
} as const;

export type ColorToken = keyof Palette;
