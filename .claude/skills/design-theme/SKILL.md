---
name: design-theme
description: Designs the site's visual identity as tokens (light and dark colors, fonts, type scale, radius, spacing feel) from BRAND.md, avoiding generic "AI-looking" defaults, and applies it in src/config/theme.ts with contrast verified. Use when setting up a new brand, when the owner wants different colors or fonts, or says the site looks generic, boring, too dark, too playful, etc.
---

# Design the theme

The theme is a small, closed set of named decisions. Every component reads
them; nothing else defines colors or fonts. Decide all of it yourself from
`BRAND.md`; ask the owner only about feeling and preferences, in plain words,
with options to pick from.

Always also apply the **no-ai-slop** skill. Sources:
[no-ai-slop/references.md](../no-ai-slop/references.md).

## Where things live

| Decision                                                   | File                                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Colors (light + dark), dark mode on/off, radius, max width | `src/config/theme.ts`                                                        |
| Fonts (name, package, weights, serif or sans fallback)     | `src/config/theme.ts` (`fonts`); site, social images and logo script read it |
| Spacing and type scales                                    | `src/styles/global.css` (`--space-*`, `--text-*`)                            |
| Derived colors (hover, soft tints, overlays)               | Computed in `src/lib/theme-css.ts`, never in CSS                             |

## Process

### 1. Write a token plan first (in your head or a scratch note)

Before touching files, read the **Vibe** section of `BRAND.md` (identity
sentence, "it is not", references, principles) and make the tokens serve it:
if a color or font would not fit the identity sentence, it is wrong. If the
section is missing, run the vibe brief first (brand-onboarding,
[vibe-brief.md](../brand-onboarding/vibe-brief.md)). If the owner chose one
of the brand one-pagers there, its palette, fonts and radius are your
starting point: refine them into full roles (light and dark), don't
replace them. Then write 6 to 10
lines: the audience and the page's main
job; 3 adjectives; the base colors (4 to 6 hex values) with their roles; the
two fonts and why; radius and shadow approach; **the one bold thing** the
brand will be remembered for. Then review the plan: anything that "could
apply to any similar business" gets replaced with a choice grounded in this
business (its materials, place, trade, customers).

<!-- Source: hallmark (nutlope/hallmark, MIT) theme "material" lines and "It is not…" (references/themes/*.md), mirror test (SKILL.md Step 2); impeccable (pbakaus/impeccable, Apache-2.0) "the rut" (skill/reference/new-work-world.md). -->

Add two lines to the plan:

- **The material sentence:** the palette and type in words taken from the
  trade's own objects, then what it is not. "Bread-crust brown on flour-sack
  white, the blue of the bakery's enamel sign for buttons; set in a sturdy
  grotesk like the price boards. Not a rustic farmhouse page, not a café
  chain." If you can't name a real object behind a color, the color is a
  guess.
- **The rut:** the look this trade always gets (green and leaves for
  gardeners, blue and white for dentists, black and gold for barbers) and
  its predictable opposite. Neither is banned, but if your plan is one of
  them, it needs a reason from this business. Then run the mirror test from
  the no-ai-slop skill: would the same trade next door get these tokens?

### 2. Colors

- Start from the owner's 1 to 2 brand colors (or propose 2 to 3 directions
  from their industry and feeling; let them pick). Build **roles**, not a bag
  of swatches: page background, surfaces (`surface`, `surfaceMuted`), text and
  muted text, `primary` (actions, links, focus), `accent` (sparse highlights,
  the bold moment), borders, `danger`/`success`, and an `surfaceInverse` band.
- **Pick a color strategy before the colors** (impeccable): _restrained_
  (tinted neutrals and one accent, the default for most small businesses),
  _committed_ (one strong brand color owns whole regions, like a shop front
  or a van livery), _full palette_ (three or four named roles, for playful
  or children's brands) or _drenched_ (the surface is the color; rarely
  right here). Write the choice in `BRAND.md`.
  <!-- Source: impeccable skill/reference/new-work.md step 4 and colorize.md (color strategy). -->
- The strongest color owns **one deliberate role or region**. Don't spend the
  action color on decoration; don't scatter tiny accents everywhere.
- **The warm default is spent.** For warm, family, food or bookish
  businesses, models reach for cream paper, a high-contrast serif with
  italic accents and a terracotta or clay accent. If your plan lands there
  and the brand didn't bring it, move one axis: the accent first, then the
  background, then the display face. Cream, beige, ivory and "paper"
  backgrounds are forbidden outright (no-ai-slop skill, the 20 signs;
  `check:slop` fails on them): use white, a light neutral or a light tint
  of the brand color that isn't warm yellow or orange.
  <!-- Source: impeccable skill/reference/new-work.md ("Treat that first palette as already spent"); hallmark references/gates.md gate 65 ("the named look"). -->
- Neutrals: tint them slightly toward the brand hue only when it adds
  cohesion; plain warm or cool grays are fine. Never washed-out gray text on
  colored surfaces.
- Pick hex values thinking in OKLCH (vary lightness, reduce chroma near white
  and black) for even steps.
- **Avoid the generic AI palettes** listed in no-ai-slop (Color) unless
  the brand truly calls for them.
- Status is never color alone (icons or text accompany errors and success).

### 3. Dark mode (on by default)

- Compose it, don't invert it: choose a dark background deliberately from the
  brand hue (not an unexamined #111), lighter surfaces express elevation,
  primary becomes a lighter tint of the brand color, accent may stay.
- Lighten `primary` only as far as contrast needs: about 5 to 7:1 against
  the dark background, keeping its saturation. Pushed to 10:1 it turns
  pastel (deep green becomes mint, brick becomes salmon) and the business
  is no longer recognisable (design standard C11).
- The inverse band stays a deep brand color in both modes.
- `theme.darkMode = false` only if the brand really must be light-only.
- The site always follows the visitor's system setting (light or dark).
  There is no switch for visitors: never add one.

### 4. Contrast (mandatory)

Run `npm run check:contrast`. It checks every text/background pair in both
modes (4.5:1 text, 3:1 control edges and focus). If something fails, fix the
**token** (darken/lighten the shared color), never patch a single component.
Tell the owner in one sentence when this changed a color they chose ("I made
the green a touch darker so the text on buttons is readable for everyone").

### 5. Fonts

- One family, or two clearly different ones (display for headings + a highly
  readable text face). Type carries the personality.
- **Avoid default AI faces** for an own-brand site, and never use
  Bricolage Grotesque: the banned and reflex fonts are listed in no-ai-slop
  (Type).
- **Find the face in the business's own lettering**, not in a list: its
  shop sign, van, stamps, price boards, the labels and plates of its trade,
  the street signs of its town. Describe that lettering in a few words
  ("narrow engraved capitals on enamel", "round hand-painted signwriting"),
  then search Fontsource for a face with that character. Write the
  lettering and the reason in `BRAND.md`.
- **Fonts converge too.** Two sites built from this template in one day both
  picked Sofia Sans Condensed with Sofia Sans, and the template's own
  default is Archivo with Atkinson Hyperlegible Next. Don't keep the
  default, and don't reach for a face just because it is condensed or
  "sturdy": that is the trades' rut. `npm run check:slop` warns about these.
- Categories to explore (examples, not picks): grotesques with a technical
  or signage feel, humanist sans for warm readable text, slab serifs for
  workshops and stamps, book serifs for calm or traditional trades. For
  body text, readability comes first (large x-height, open shapes, a plain
  zero for prices).
- Only variable fonts for the site (`@fontsource-variable/<name>`), latin
  subset, only the axes you use. **Never** link Google Fonts or any CDN.

To change a font:

```bash
npm install @fontsource-variable/<name> @fontsource/<name>
```

1. `src/config/theme.ts` → `fonts`: set `name` (as Fontsource writes it),
   `package` (the npm name after `@fontsource-variable/`), `weights` (the
   variable range, e.g. `"100 900"`; see the font's Fontsource page or
   `node_modules/@fontsource-variable/<name>/package.json`) and `category`
   (`"serif"` or `"sans-serif"`). The site, the social images and
   `scripts/logo-wordmark.ts` all read from there.
2. Check the files exist: `ls node_modules/@fontsource-variable/<name>/files/*latin-wght-normal.woff2`
   and `ls node_modules/@fontsource/<name>/files/*latin-{400,700}-normal.woff`.
3. `npm uninstall` the old font packages.
4. Look at the digits: some faces draw a slashed or dotted zero by default
   (Atkinson Hyperlegible Next does). In prices that reads as "Ø", which
   German readers know as "average". Prefer a face with a plain zero, or
   check that `font-variant-numeric` can switch it off.
5. Polish, Czech, Turkish, Vietnamese and similar languages need letters
   outside the `latin` subset: then also load the `latin-ext` file (add a
   second `src` entry in `astro.config.ts`).

### 6. Shape and space

- `radius` in theme.ts: 0.25 to 0.5 for precise/professional, 0.75 to 1 for
  friendly, larger for playful. Nested corners must be concentric (a child's
  radius never larger than its parent's).
- Shadows: few and soft; elevation by surface color first (glows are out,
  see no-ai-slop). No hard neobrutalist offsets unless the brand is
  neobrutalist.
- Spacing rhythm: design-components skill (styling rules); space around
  headings: typesetting skill.
- Avoid the "same radius, same shadow, same padding on everything" card kit
  (no-ai-slop, Layout).

### 7. Type scale checks

The fluid scale in `global.css` already follows the **typesetting** skill
(sizes, line height, line length, letter spacing). Only adjust if the
chosen fonts need it (e.g. a wide display face gets smaller `--text-4xl`),
and keep within the typesetting rules.

## Finish

1. `npm run check:contrast`, `npm run build`, then look at the site in light
   and dark (`npm run dev`) and at `dist/og/home.png`.
2. Run the squint test (no-ai-slop final review) on the home page.
3. Update "Visual direction" in BRAND.md with the decisions and the reason
   for each in one line.
4. Show the owner the result and ask about the **feeling**, not the hex codes:
   "Does this feel like your business? Warmer, calmer, bolder?"
