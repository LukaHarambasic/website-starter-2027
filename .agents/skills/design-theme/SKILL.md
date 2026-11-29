---
name: design-theme
description: Designs the site's visual identity as tokens (light and dark colors, fonts, type scale, radius, spacing feel) from BRAND.md, avoiding generic "AI-looking" defaults, and applies it in src/config/theme.ts, astro.config.ts and the OG renderer with contrast verified. Use when setting up a new brand, when the owner wants different colors or fonts, or says the site looks generic, boring, too dark, too playful, etc.
---

# Design the theme

The theme is a small, closed set of named decisions. Every component reads
them; nothing else defines colors or fonts. Decide all of it yourself from
`BRAND.md`; ask the owner only about feeling and preferences, in plain words,
with options to pick from.

Grounded in 2026 guidance from Anthropic's frontend-design skill, Chrome's
Modern Web Guidance, Vercel's Web Interface Guidelines, Paul Bakaus'
Impeccable and the 2026 "design slop" analyses.

## Where things live

| Decision                                                   | File                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Colors (light + dark), dark mode on/off, radius, max width | `src/config/theme.ts`                                                           |
| Fonts (files and fallbacks)                                | `astro.config.ts` (`fonts`), static copies for social images in `src/lib/og.ts` |
| Spacing and type scales                                    | `src/styles/global.css` (`--space-*`, `--text-*`)                               |
| Derived colors (hover, soft tints, overlays)               | Computed in `src/lib/theme-css.ts`, never in CSS                                |

## Process

### 1. Write a token plan first (in your head or a scratch note)

Before touching files, write 6 to 10 lines: the audience and the page's main
job; 3 adjectives; the base colors (4 to 6 hex values) with their roles; the
two fonts and why; radius and shadow approach; **the one bold thing** the
brand will be remembered for. Then review the plan: anything that "could
apply to any similar business" gets replaced with a choice grounded in this
business (its materials, place, trade, customers).

### 2. Colors

- Start from the owner's 1 to 2 brand colors (or propose 2 to 3 directions
  from their industry and feeling; let them pick). Build **roles**, not a bag
  of swatches: page background, surfaces (`surface`, `surfaceMuted`), text and
  muted text, `primary` (actions, links, focus), `accent` (sparse highlights,
  the bold moment), borders, `danger`/`success`, and an `surfaceInverse` band.
- The strongest color owns **one deliberate role or region**. Don't spend the
  action color on decoration; don't scatter tiny accents everywhere.
- Neutrals: tint them slightly toward the brand hue only when it adds
  cohesion; plain warm or cool grays are fine. Never washed-out gray text on
  colored surfaces.
- Pick hex values thinking in OKLCH (vary lightness, reduce chroma near white
  and black) for even steps.
- **Avoid 2026's generic palettes** unless the brand truly calls for them:
  purple/lavender accents and purple-to-blue gradients, warm cream with
  terracotta, near-black with acid green or vermilion, permanent dark mode
  with gray text, gradients everywhere, colored glows.
- Status is never color alone (icons or text accompany errors and success).

### 3. Dark mode (on by default)

- Compose it, don't invert it: choose a dark background deliberately from the
  brand hue (not an unexamined #111), lighter surfaces express elevation,
  primary becomes a lighter tint of the brand color, accent may stay.
- The inverse band stays a deep brand color in both modes.
- `theme.darkMode = false` only if the brand really must be light-only.
  Visitors get System / Light / Dark via the footer switch.

### 4. Contrast (mandatory)

Run `npm run check:contrast`. It checks every text/background pair in both
modes (4.5:1 text, 3:1 control edges and focus). If something fails, fix the
**token** (darken/lighten the shared color), never patch a single component.
Tell the owner in one sentence when this changed a color they chose ("I made
the green a touch darker so the text on buttons is readable for everyone").

### 5. Fonts

- One family, or two clearly different ones (display for headings + a highly
  readable text face). Type carries the personality.
- **Avoid default AI faces** for an own-brand site: Inter everywhere, Space
  Grotesk, Instrument Serif, Geist, a serif-italic accent word in the hero.
  **Never use Bricolage Grotesque** (banned by the template owner). The
  no-ai-slop skill has the full list.
- Good starting points by feeling (all on Fontsource, verify availability):
  - sturdy, crafted, trades: Archivo, Schibsted Grotesk, Hanken Grotesk
  - calm, professional: Source Serif 4 + Source Sans 3, Literata, Public Sans
  - friendly, modern: Figtree, Onest, Plus Jakarta Sans
  - readable body text for any brand: Atkinson Hyperlegible Next, Source Sans 3
- Only variable fonts for the site (`@fontsource-variable/<name>`), latin
  subset, only the axes you use. **Never** link Google Fonts or any CDN.

To change a font:

```bash
npm install @fontsource-variable/<name> @fontsource/<name>
```

1. `astro.config.ts`: update `name`, the `src` file path (check the real file
   name in `node_modules/@fontsource-variable/<name>/files/`, use the
   `latin-wght-normal.woff2`) and the `weight` range. Keep `cssVariable`.
2. `src/lib/og.ts`: point the static `.woff` files (400 and 700) to
   `@fontsource/<name>` so social images use the same font.
3. `knip.json`: replace the old font package names in `ignoreDependencies`.
4. `npm uninstall` the old font packages.

### 6. Shape and space

- `radius` in theme.ts: 0.25 to 0.5 for precise/professional, 0.75 to 1 for
  friendly, larger for playful. Nested corners must be concentric (a child's
  radius never larger than its parent's).
- Shadows: few and soft; elevation by surface color first. No colored glows,
  no hard neobrutalist offsets unless the brand is neobrutalist.
- Rhythm comes from contrast between tight and generous spacing, using the
  existing `--space-*` scale. More space above a heading than below it.
- Avoid the "same radius, same shadow, same padding on everything" card kit.

### 7. Type scale checks

Detailed rules for line length, breaks, hyphenation and text CSS are in
the **typesetting** skill.

The fluid scale in `global.css` already respects: body 1rem minimum, line
height ~1.5 for text and ~1.15 for headings, prose 45 to 75 characters wide,
max size no more than 2.5× min (zoom-safe), display tracking no tighter than
-0.04em. Only adjust if the chosen fonts need it (e.g. a wide display face
gets smaller `--text-4xl`).

## Finish

1. `npm run check:contrast`, `npm run build`, then look at the site in light
   and dark (`npm run dev`) and at `dist/og/home.png`.
2. Squint test: blur your eyes at the home page; the headline, the primary
   button and the section groups should still read in that order.
3. Update "Visual direction" in BRAND.md with the decisions and the reason
   for each in one line.
4. Show the owner the result and ask about the **feeling**, not the hex codes:
   "Does this feel like your business? Warmer, calmer, bolder?"
