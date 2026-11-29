---
name: design-components
description: Rules for the reusable building blocks (src/components/ui and src/components/sections): reuse, extend or create, token styling, container queries, accessibility, ui-sdk for anything interactive, and the standard UX patterns. Use before creating or changing any component, button, card, form field, navigation, section layout or interactive element.
---

# Design components

The site stays consistent because **every page is assembled from the same
small set of components**. You own this set. The owner never sees the word
"component"; for them you "add a section with customer quotes" or "make the
buttons rounder everywhere".

Always also apply the **no-ai-slop** skill.

## The inventory

**Blocks** (`src/components/ui/`): `Button`, `Icon`, `Container`, `Section`,
`SectionHeading`, `Grid`, `Card`, `Badge`, `Media`, `Prose`, `Logo`,
`FormField`, `Accordion`, `Tabs`, `ThemeSwitch`, `MapEmbed`.

**Sections** (`src/components/sections/`): `Hero`, `PageHeader`,
`FeatureGrid`, `Split`, `Stats`, `Steps`, `Testimonials`, `Faq`,
`PricingPlans`, `Team`, `InstagramGallery`, `ContactSection`, `CtaBand`.

**Layout** (`src/components/layout/`): `Header` (with the mobile menu
drawer), `Footer`.

Read a component before using it; the props are typed and documented at the
top of each file.

## Decision order

1. **Reuse** an existing section with different content.
2. **Extend** it with a small, well-named prop (`reverse`, `tone`, `cols`,
   an optional slot) when the need is a variation of the same thing.
3. **Create** a new section only for a genuinely new content type (e.g. a
   timetable, a menu card, a service-area list). Build it from existing
   blocks. Create a new block only if no block fits.
4. Never style one-off markup inside a page file. If a page needs it, it's a
   component.

## Standard patterns only

This is the one list of standard UX patterns for the whole project
(`AGENTS.md` hard rule 0 points here). Visitors should never have to learn
how this site works. Use the patterns they know from every good website:

- Header: logo left (links home), up to 6 navigation items on the right, one
  primary button ("Get a quote", "Book a table"). On small screens only: a
  "Menu" button with text, opening a side drawer, plus a phone button
  (`tel:` link) next to it, because local customers call from their phones.
  No hamburger-only icon, no mega menus, no hidden navigation on desktop, no
  experimental navigation.
- Footer: contact details, opening hours, address, page links, legal links,
  social links, the theme switch.
- Sections stack vertically in a clear order (which sections, in which
  order: design-pages skill); content in normal reading order; normal
  scrolling and a normal cursor: no horizontal scrolling sections, no
  scroll-jacking or other scroll effects, no parallax, no custom cursors, no
  carousels/sliders for important content, no auto-playing anything.
- Links look like links (underlined in running text); buttons look like
  buttons. Links navigate (`<a>`), buttons act (`<button>`).
- Forms: visible labels above fields, one column, few fields, clear
  required/optional marking, errors next to the field in words, a specific
  button label, a thank-you page.
- No breadcrumbs (1 to 10 page sites don't need them; the header navigation
  is enough), and no `BreadcrumbList` structured data. No popups or modals
  on load, no newsletter overlays, no cookie walls when nothing needs
  consent, no chat bubbles unless the owner explicitly wants one.

## Styling rules (enforced by the checks)

- Scoped `<style>` in the component; class names in kebab-case
  (`.price-amount`, modifiers `.card--emphasis`).
- Only tokens: `var(--color-*)`, `var(--space-*)`, `var(--text-*)`,
  `var(--radius*)`, `var(--font-family-*)`, `var(--shadow-*)`,
  `var(--focus-ring)`, `var(--duration)`/`var(--ease)`. No hex, rgb, hsl,
  named colors, `color-mix()` or inline `style=""`. A new color need = a new
  token in `src/config/theme.ts` (and in `scripts/check-contrast.ts` if text
  sits on it).
- **Layouts respond to their container, not the screen.** `Container` is a
  size container; use `@container (min-width: …)` for columns. Write the
  one-column mobile layout first; it must work without the container query
  (older browsers get it). Use `@media (min-width/max-width)` only for
  things tied to the viewport (header). Never `@media (width < …)` range
  syntax.
- Spacing: rhythm through contrast (tight inside a group, generous between
  groups), using the `--space-*` scale. Gaps between sections stay even:
  `Section` drops its top padding after the hero or a same-tone neighbour.
  Don't add margins around sections to "make room", because a double gap
  reads as the end of the page.
- Boxes only for things that are clickable or compared side by side (a
  linked service, a price plan, a quote). Everything else is a plain item
  (`Card plain`, which `FeatureGrid` uses automatically when no item has
  `href`), not a grid of identical tiles (design standard C8).
- Never give a box that holds text a fixed `aspect-ratio` or `height` with
  `overflow: hidden`. Text grows with zoom, translation and narrow columns,
  and gets clipped (this broke `MapEmbed` once). Use `min-height` or apply
  the ratio only to media.
- Text containers, text widths, wrapping, hyphenation and the space around
  headings follow the **typesetting** skill (use `var(--measure*)`, pass copy
  through `tidy()`).
- Motion: only as state feedback on interaction (hover, press, focus, open,
  close of accordion or menu), `var(--duration)` (160 ms) with
  `var(--ease)`, on `transform`, `opacity` and colors only, never
  `transition: all`. The reduced motion rule in `global.css` covers the rest.
  Which motion reads as AI decoration: no-ai-slop skill (Motion).

## Accessibility recipe (WCAG 2.2 AA)

- Semantic elements first: `section` with `aria-labelledby` its heading,
  lists for lists (`Grid as="ul"`), `dl` for label/value pairs, `figure` +
  `blockquote` for quotes, `address` for addresses.
- Exactly one `h1` per page (Hero or PageHeader). Headings never skip a
  level; sections use `h2`, items inside them `h3`.
- Every interactive element: visible focus (`:focus-visible` uses
  `var(--focus-ring)` plus `outline: 2px solid transparent` so it also shows
  in Windows high-contrast mode), min 44×44 px touch target, an accessible
  name. Icon-only controls need `aria-label` or `<Icon label="…">`.
- Images through `<Media>` with meaningful `alt` (or `alt=""` if purely
  decorative). Decorative icons stay `aria-hidden` (the default).
- Color is never the only signal (errors have text, current page has an
  underline).
- Content must be fully usable at 320 px wide and at 200% zoom.
- New text/background combinations: add them to `scripts/check-contrast.ts`.

## Interactive components: ui-sdk

Anything with behavior (open/close, tabs, menus, dialogs, form validation,
toggles) uses **ui-sdk web components** (`@ui-sdk/web`, version pinned
because it's beta). They bring keyboard support, focus handling and ARIA.

1. Read `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`, then
   `node_modules/@ui-sdk/web/docs/llms.txt`, then only the component page you
   need (`node_modules/@ui-sdk/web/docs/components/<name>.md`).
2. Render the custom elements in the Astro template with the documented
   composition. Server-render the initial state: hidden parts get `hidden`
   (write `hidden={open ? undefined : true}`; `hidden={false}` renders
   `hidden="false"`, which still hides). Make the pre-upgrade HTML readable:
   all content is in the page, so search engines and AI crawlers see it.
3. Load the JavaScript lazily:
   ```astro
   <script>
     import { loadWhenNear } from "../../lib/load-when-near.ts";
     loadWhenNear("ui-tabs", () => import("@ui-sdk/web/tabs"));
   </script>
   ```
   Above-the-fold menus load on first interaction (see `Header.astro`).
4. Style from state attributes (`[data-open]`, `[data-selected]`,
   `[aria-expanded="true"]`, `[data-checked]`), never from script.
5. Never hand-write `role="dialog|tablist|menu|listbox|switch|..."`.
6. Add a Playwright test in `tests/site.spec.ts` for the interaction.

Plain links, buttons that navigate and simple disclosure don't need ui-sdk;
the existing `Button` is a native `<a>`/`<button>`.

## Third-party content

The rule is `AGENTS.md` hard rule 4. In practice: build a click-to-load
facade like `MapEmbed.astro` (nothing loads until the visitor clicks),
allow only that frame in the CSP in `astro.config.ts`, and add the service
to the privacy policy (legal-documents skill). Social media works like
`InstagramGallery.astro`.

## Finish

`npm run check` and `npm run build`, look at the component in light and dark
mode, at 375 px and 1280 px wide, and with the keyboard only. Then run the
quality-check skill.
