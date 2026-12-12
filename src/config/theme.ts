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
      bg: "#f5f4f0",
      surface: "#ffffff",
      surfaceMuted: "#ebe9e2",
      surfaceInverse: "#1c2124",
      onSurfaceInverse: "#f3f2ee",
      text: "#1c2124",
      textMuted: "#4b5358",
      border: "#d9d6cd",
      borderStrong: "#7b8287",
      primary: "#1d5a50",
      onPrimary: "#ffffff",
      accent: "#e85d43",
      onAccent: "#1e0904",
      danger: "#b42318",
      success: "#1d6b45",
    },
    dark: {
      bg: "#14181a",
      surface: "#1b2023",
      surfaceMuted: "#21272a",
      surfaceInverse: "#0f2f2a",
      onSurfaceInverse: "#f3f2ee",
      text: "#ecebe6",
      textMuted: "#a9b0b3",
      border: "#2d3437",
      borderStrong: "#737c80",
      primary: "#6cc2b0",
      onPrimary: "#0b201c",
      accent: "#f08a70",
      onAccent: "#1e0904",
      danger: "#ff8a80",
      success: "#7fd4a2",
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
    heading: { name: "Overpass", package: "overpass", weights: "100 900", category: "sans-serif" },
    body: { name: "Source Sans 3", package: "source-sans-3", weights: "200 900", category: "sans-serif" },
  },

  /** Corner radius in rem: 0 for sharp, 0.5 for soft, 1.5 for very round. */
  radius: 0.25,

  /** Max content width in rem. */
  containerWidth: 76,
} as const;

export type ColorToken = keyof Palette;
