---
name: typesetting
description: Rules and modern CSS (with fallbacks) for text that reads calmly: line length, line breaks, hyphenation, line height, letter spacing, sizes, numbers, quotes and non-breaking spaces. Use whenever you add or change text styles, headings, paragraphs, buttons, prices, long words, other languages, or the owner says text looks cramped, too wide, ragged or hard to read.
---

# Typesetting

Good typesetting is invisible: text simply reads easily. Most of it is built
into this template; your job is to keep it that way when you add components
or content. Never explain this to the owner in typographic terms; say "I made
the lines shorter so the text is easier to read".

Sources: [no-ai-slop/references.md](../no-ai-slop/references.md).

## What's already set (don't duplicate it)

| Thing                         | Where                                                                                                                       | Value                                                           |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Type scale (fluid, zoom-safe) | `global.css` `--text-*`                                                                                                     | `clamp(rem, rem + vw, rem)`, max ≤ 2.5× min                     |
| Line height                   | `--leading-normal` (1.6, 1.65 in dark mode), `--leading-tight` (1.15)                                                       |                                                                 |
| Measure                       | `--measure` 65ch, `--measure-lede` 55ch, `--measure-narrow` 40ch, `--measure-display` 18ch                                  |                                                                 |
| Letter spacing                | `--tracking-display` (h1, h2), `--tracking-heading` (h3, h4)                                                                |                                                                 |
| Wrapping                      | `text-wrap: balance` on headings, `pretty` on paragraphs, list items, `dd`, captions, quotes                                |                                                                 |
| Hyphenation                   | `hyphens: auto` + `hyphenate-limit-chars: 10 4 4` on running text, off for English; `hyphens: manual` on headings and ledes | needs `lang` on `<html>` (set from `site.locale`)               |
| Long words and URLs           | `overflow-wrap: break-word` on `html`                                                                                       |                                                                 |
| Copy fixes                    | `tidy()` in `src/lib/typography.ts`, applied by the sections                                                                | number–unit no-break spaces, ratings, ’ apostrophes, … ellipsis |
| Quotes in testimonials        | `content: open-quote / close-quote`                                                                                         | follows the page language                                       |
| Numbers in prices and stats   | `font-variant-numeric: tabular-nums`                                                                                        |                                                                 |
| Links                         | `text-underline-offset: 0.2em`, thickness scales with the font                                                              |                                                                 |

## Line length (measure)

- Running text: **45 to 75 characters per line**, ideal around 65. Use
  `max-width: var(--measure)` on the text element (not on the whole
  section), so images and grids can stay wide.
- Intro paragraphs (ledes) are larger, so shorter: `var(--measure-lede)`.
- Big headlines: `var(--measure-display)` (about 18 characters) gives 2 to 3
  balanced lines on desktop instead of one long line.
- Small print and notes: `var(--measure-narrow)`.
- Use `ch` for text widths (it scales with the font), `rem`/`%` for layout
  widths. Never set a measure in `px`.
- Check single-column layouts on tablets (around 700 to 900 px wide): that's
  where text most often runs too long.
- Centered text only for short blocks (headings, 1 to 2 lines of lede).
  Paragraphs are left-aligned, never justified (`text-align: justify`
  creates rivers on the web).

## Line breaks

- **Headings:** `text-wrap: balance` evens out the lines (no single word left
  alone on the last line). Chromium balances up to about 6 lines; that's
  plenty for headings. Don't use it on long text (performance) or globally.
- **Paragraphs:** `text-wrap: pretty` avoids a single short word on the last
  line (orphan). Browsers without support just wrap normally.
- **Keep together** what belongs together, with a no-break space (U+00A0):
  numbers and units ("30 kWp", "8 weeks", "€ 89" in German), dates ("12
  March"), titles and names ("Dr. Weber"), phone numbers. `tidy()` handles
  common units (energy, m/m²/m³, cm, kg, t, °C, €, time in English and
  German; add your trade's units to `src/lib/typography.ts`); `phoneLabel` handles the phone number. For a short label
  that must not wrap (a price, a button), `white-space: nowrap` on that
  element only.
- **Never** insert `<br>` to fix a line break for one screen size; it breaks
  on every other size. Use measure and `balance` instead. Exception:
  addresses and poems.
- **Long words** (German compounds like "Photovoltaikanlage", long emails or
  URLs): `overflow-wrap: break-word` prevents overflow; `hyphens: auto`
  breaks words properly when they don't fit. For a URL or email shown as
  text, optionally add `<wbr>` after `@`, `/` or `.`.
- **Hyphenation** only works with the correct `lang` on the page (and on
  any element in another language: `<span lang="de">`). It is off for
  headings, buttons and navigation (a hyphenated button looks broken).
  `hyphenate-limit-chars: 10 4 4` hyphenates only words of 10+ letters,
  keeping 4+ letters on each side, so German compounds break gracefully.
  Safari ignores the limit (it still hyphenates, a bit more often).
- **No hyphenation in English, and never in ledes.** In practice browsers
  still split ordinary English words ("busi-nesses", "elec-tricians"), so
  `global.css` turns hyphenation off for `:lang(en)` running text. Ledes
  and other large intro text use `hyphens: manual` in every language (set
  it in every section that holds a lede): a broken word in the first paragraph looks sloppy.
  German body text keeps `hyphens: auto`. Check the hero lede at 390 px.

## Line height and spacing

- Body 1.5 to 1.7 (`--leading-normal`); headings 1.1 to 1.25
  (`--leading-tight`); large display text can go to 1.05. Always unitless
  (`line-height: 1.6`, never `24px`).
- Wider measure → more line height. Light text on dark → a bit more line
  height (done in dark mode).
- More space above a heading than below it, so it belongs to its text.
- Paragraph spacing about one line (`margin-block-start: var(--space-4)` in
  `Prose`; `gap` in grids). No empty paragraphs or `<br><br>`.
- Never fix heights on text containers (buttons, badges, cards): use
  `min-height` and padding, so text can grow (zoom, translations, WCAG
  1.4.12 text spacing).

## Size

- Body text at least 1rem (16 px). Small print at least 0.875rem and only for
  secondary information.
- Font sizes only from the `--text-*` scale (rem-based, so the visitor's
  browser setting works). No `px` font sizes, no `vw`-only sizes.
- Form controls at least 1rem (`max(1rem, 1em)`) so iPhones don't zoom in.
- Adjacent sizes must differ clearly; if two sizes look almost the same,
  use the same one.
- Facts are never smaller or paler than the prose around them. Prices,
  sizes and times in bullet lists use the paragraph size, and the hero
  proof points use body size in the full text color, not
  `--text-sm` muted. Small muted text is for secondary notes only.

## Letter spacing and case

- Tighten only large text (`--tracking-display`, -0.01 to -0.03em). Never
  tighter than -0.04em. Body text: 0.
- All caps: avoid (the slop check warns on `text-transform: uppercase`).
  Use weight or color for labels instead.
- Sentence case for headings and buttons.
- Don't fake bold or italic: only use weights and styles the font provides
  (the variable fonts cover all weights; italic isn't loaded by default, so
  avoid long italic passages or add the italic file in `astro.config.ts`).

## Numbers and symbols

- Prices, tables, stats: `font-variant-numeric: tabular-nums` so digits align.
- Real characters: ’ (apostrophe), “ ” or „ “ (quotes by language), … (one
  ellipsis), – (en dash for ranges: 08:00–17:00), × (multiplication), ² ³.
  `tidy()` fixes apostrophes and ellipses automatically; write ranges with
  an en dash yourself.
- Local formats: "€9,900" in English, "9.900 €" in German; 24-hour time in
  most of Europe; dates written out ("12 March 2026") rather than 12/03.

## Links and emphasis

- Links in running text are underlined (thin, with offset); headings and
  cards may drop the underline when the whole element is clearly clickable.
- Emphasis with weight (`<strong>`), sparingly. No underline for emphasis,
  no colored words in headlines.

## Modern CSS, with fallbacks

Everything here degrades gracefully in older browsers (they get normal
wrapping):

```css
h1,
h2,
h3 {
  text-wrap: balance;
  hyphens: manual;
}
p,
li {
  text-wrap: pretty;
  hyphens: auto;
  hyphenate-limit-chars: 10 4 4;
}
html {
  overflow-wrap: break-word;
  font-kerning: normal;
}
.price {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
a {
  text-underline-offset: 0.2em;
  text-decoration-thickness: max(1px, 0.0625em);
}
```

Optional enhancements, only where they clearly help:

- `text-box: trim-both cap alphabetic` to optically center text in buttons
  and badges (Chrome 133+, Safari 18.2+; others ignore it). Check that the
  fallback still looks centered before using it.
- `font-optical-sizing: auto` is the default for variable fonts with an
  optical size axis; leave it on.

Avoid: `text-rendering: optimizeLegibility` (slow on long pages),
`-webkit-font-smoothing` overrides, `letter-spacing` on body text,
`text-align: justify`, `word-break: break-all` (breaks words anywhere), and
`hyphens: auto` on headings or buttons.

## Check before you finish

1. Resize from 320 px to 1440 px wide: no line of running text over ~75
   characters, no overflow, no lone word on headline last lines.
2. Zoom to 200%: nothing clipped or overlapping.
3. Long German or English words and the email address in the footer don't
   overflow on a 320 px screen.
4. Prices, times, phone numbers and "number + unit" never split across lines.
5. `npm run lint` (Stylelint keeps colors and font families on tokens;
   font sizes and spacing on `var(--text-*)`/`var(--space-*)` are yours
   to keep).
