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
      bg: "#f8f5f0",
      surface: "#ffffff",
      surfaceMuted: "#efe9e1",
      surfaceInverse: "#2b2622",
      onSurfaceInverse: "#f6f1ea",
      text: "#231f1c",
      textMuted: "#59514b",
      border: "#e2dad0",
      borderStrong: "#857a71",
      primary: "#a0361f",
      onPrimary: "#ffffff",
      accent: "#e3a640",
      onAccent: "#241a0b",
      danger: "#b3261e",
      success: "#2f6b3a",
    },
    dark: {
      bg: "#171412",
      surface: "#1f1b18",
      surfaceMuted: "#27221e",
      surfaceInverse: "#33281f",
      onSurfaceInverse: "#f6f1ea",
      text: "#f1ebe4",
      textMuted: "#b9ada3",
      border: "#3a332d",
      borderStrong: "#82766c",
      primary: "#df8d6d",
      onPrimary: "#2a0d05",
      accent: "#e8b04e",
      onAccent: "#241a0b",
      danger: "#ff8a80",
      success: "#86c99a",
    },
  } satisfies Record<"light" | "dark", Palette>,

  /**
   * true: dark mode follows the visitor's system setting and the footer shows
   * a System / Light / Dark switch. false: the site is always light.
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
    heading: { name: "Bitter", package: "bitter", weights: "100 900", category: "serif" },
    body: {
      name: "Source Sans 3",
      package: "source-sans-3",
      weights: "200 900",
      category: "sans-serif",
    },
  },

  /** Corner radius in rem: 0 for sharp, 0.5 for soft, 1.5 for very round. */
  radius: 0.375,

  /** Max content width in rem. */
  containerWidth: 76,
} as const;

export type ColorToken = keyof Palette;
