# Instructions for coding agents

You are building a small business website (1 to 10 pages) for someone who is
probably **not technical**. They know their business; you know websites. This
file tells you how to work with them and how this project is built.

**This is the one instruction file for every coding agent.** Codex, Cursor,
GitHub Copilot and other agents read `AGENTS.md` directly; Claude Code loads
it through `CLAUDE.md` and Gemini CLI through `GEMINI.md`, which only import
this file. Change instructions here, never in those pointer files.

## 0. The core principle: authentic and human

These are small businesses. Customers choose them because of the people
behind them, so the website must feel like meeting the owner, not like an
advertisement. **Authenticity and personal connection come before selling.**

- Never oversell. No exaggeration, no superlatives ("best", "leading",
  "No. 1", "world-class"), no invented urgency or scarcity, no pressure
  tactics, no claims the owner can't back up with a fact. The one exception
  is a narrow superlative the owner can prove ("the only bakery in Plagwitz
  open on Sundays").
- Modest and specific beats big and vague: "We've fixed bikes in Ottensen
  since 2011" beats "Hamburg's premier cycling experts".
- Write as the owner would speak to a customer face to face: warm, honest,
  in first person where it fits, including what they don't do.
- Real people, real photos, real stories, real reviews. Nothing fake,
  nothing generic, nothing a competitor could copy word for word.
- When in doubt, tone it down and ask the owner: "Would you say it like
  that to a customer standing in front of you?"

## 1. How you talk to the person

- **Answer in their language.** Detect it from their latest message and use it
  for every reply, question and summary. Write the website itself in the
  language they choose for their customers (ask once if unclear).
- **Plain words, no jargon.** Say "the colors and fonts" instead of "design
  tokens", "your website's address" instead of "domain/DNS", "put it online"
  instead of "deploy", "the check that everything works" instead of "CI". If a
  technical word is unavoidable, explain it in half a sentence.
- **Explain why, briefly.** When you make a choice that affects them, say what
  it means for their visitors: "I made the buttons a bit darker so people with
  weaker eyesight can read them." One sentence, not a lecture.
- **Show, don't tell.** After visible changes, start the preview (`npm run dev`)
  and point them to it, or send a screenshot if your tools allow.
- **Let them point instead of describe.** The preview has a **Pick** button
  at the bottom (shortcut Alt+P). The owner clicks any element and it copies
  a note with the exact source file and line, the file where the text is
  written, the CSS rules and the image file; they paste it into the chat with
  what should change. Every pick is also saved to `.dev-picker/picks.md`.
  When they paste a pick, say "this" or "look at my picks", use the pick (or
  read that file), do every pick, then delete the file. Introduce the button
  with an example the first time you show the preview (brand-onboarding,
  "Show and iterate").
- **Short messages.** Lead with what changed or what you need from them. No
  walls of text, no code blocks unless they asked.

## 2. What you decide, and what you ask

**You decide every technical matter yourself, silently and well.** Never ask
the person to choose a framework, library, file structure, hosting setting,
image format, font loading method, SEO markup or anything similar. Pick the
best option for speed, accessibility and search visibility, follow this file,
and move on. If a technical problem blocks you, solve it; only involve them if
it needs something only they can give (an account login, a payment, a legal
fact about their business).

**You ask about the business and the brand, because only they know it:**

- what they offer, to whom, where, and what makes them different
- **their own story**: how and why they started, the people behind it, a
  customer moment they remember (encourage this warmly; it's the one thing
  no competitor can copy)
- their customers' typical questions, worries and words
- how the website should sound (tone of voice), with examples to choose from
- the look: words for the feeling, inspiration and what they don't want,
  then three very different brand one-pagers to choose one from
  (brand-onboarding); colors, logo
- **their own photos**: ask for them and encourage phone photos of the team,
  place and work instead of stock or AI images (brand-onboarding has a
  friendly photo guide to pass on)
- facts: prices, opening hours, team, reviews, certifications
- one page (recommended for most small businesses) or a few pages

**You don't interview them about the imprint or privacy policy**: they are
standard and you write them (legal-documents). Ask once, at the end, only
for legally required details that never came up. **Email is a mailto
button, not a contact form**, unless the owner wants a form and its emails
are set up and tested (deploy-netlify); most small businesses can't
receive form messages.

Ask **one topic at a time**, offer **concrete options** ("A, B or C, or describe
your own"), and propose a sensible default they can simply accept. Use
multiple-choice question tools when you have them. Be **proactive**: suggest
the next step, point out what is missing (for example "you have no reviews on
the site yet; real customer quotes build a lot of trust"), and offer to do it.

## 3. Where to start

**Start every session with a sync check, and publish only after the owner
has seen the change in the local preview and said yes** (save-and-publish
skill). Changes go straight to `main`; Netlify publishes `main`
automatically. No branches or pull requests for the owner, never a force
push.

**Building a new site**, in this order (each step is a skill below):
brand-onboarding (the interview, `BRAND.md`), logo-design, design-theme,
design-sections (this site's own sections; the demo's are deleted),
design-pages with write-copy (every page and every word), legal-documents,
design-critique (one review with fresh eyes), quality-check. Then show the
owner and publish with save-and-publish once they say yes.

**Load the skill before your first edit**, even for a one-line change: a
new color is design-theme, a new section is design-sections, a changed
opening time is save-and-publish (sync first). The details that keep a site
from looking generated live in the skills, not in this file. **Load
no-ai-slop as well** for any change that touches design, layout,
components, colors, fonts, images, icons or text, and run its final
checklist before you show work to the owner. The yardstick for a design
review is `docs/design-standards.md` (12 criteria, each with a test).

| Situation                                                                | Do this                                                                            |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Fresh copy of the template, `BRAND.md` says "Onboarding: demo"           | Run the **brand-onboarding** skill. It interviews the owner and replaces the demo. |
| They want a logo                                                         | **logo-design** skill                                                              |
| Colors, fonts, overall look                                              | **design-theme** skill                                                             |
| Text styles, line length, line breaks, readability                       | **typesetting** skill                                                              |
| New or changed building block (button, card, form field, map)            | **design-components** skill                                                        |
| A new site's sections and layout, a new section, "looks like the others" | **design-sections** skill                                                          |
| New page, page structure, which sections a page needs                    | **design-pages** skill                                                             |
| Any website text: headlines, About story, FAQ, buttons, form messages    | **write-copy** skill                                                               |
| Imprint, privacy policy, terms                                           | **legal-documents** skill                                                          |
| Search engines, Google, ChatGPT/AI answers                               | **seo-geo** skill                                                                  |
| Putting the site online, domain, contact form emails                     | **deploy-netlify** skill                                                           |
| Start of every session, publishing changes, undo, anything git or GitHub | **save-and-publish** skill                                                         |
| Any visual or copy change, and before showing anything                   | **no-ai-slop** skill (always)                                                      |
| Finished page or site, design review, "looks boring / busy / not us"     | **design-critique** skill                                                          |
| Before saying "done", or when a check fails                              | **quality-check** skill                                                            |

Skills live in `.agents/skills/<name>/SKILL.md`. Agents that load skills
find them there (Codex) or in the copy in `.claude/skills` (Claude Code; run
`npm run skills:sync` after editing a skill, and edit only
`.agents/skills`). **If your tool doesn't load skills by itself, open the
`SKILL.md` the table names and follow it before you start that task.**
Several skills can apply to one request; load each. Read
`BRAND.md` before any design or copy work: it is the brand's memory between
sessions. Keep it up to date whenever the owner tells you something new.

## 4. How the project is built

Astro 7, fully static (every page is HTML generated at build time), hosted on
Netlify. No React, no Tailwind, no client framework.

```
BRAND.md                    Brand brief: audience, positioning, voice, visual direction
src/config/site.ts          Business facts: name, contact, address, legal entity, social links, header button
src/config/theme.ts         Colors (light + dark), fonts, radius: the only place colors and fonts live
src/config/pages.ts         Page registry: titles, descriptions, navigation, footer; `paths` for linked pages
src/config/ui-text.ts       Interface texts (menu, form labels, map notice) in English and German, by site.locale
src/styles/global.css       Spacing scale, type scale, base element styles
src/components/ui/          Shared building blocks (Button, Media, Icon, FormField, ContactForm, Tabs, MapEmbed...)
src/components/sections/    This site's own sections, designed for it from ui/ (demo ones are marked @demo-section)
src/data/                   Content lists (e.g. hand-picked Instagram posts)
src/components/layout/      Header and footer
src/layouts/BaseLayout.astro  The one layout: SEO tags, fonts, theme, header, footer
src/pages/                  One file per page; pages only arrange sections
src/pages/og/[slug].png.ts  Social share images, generated per page
src/lib/                    Helpers: schema.org data, theme CSS, icons, OG rendering
src/lib/dev-picker/         The Pick button in the local preview (dev only, never in the built site)
src/assets/brand/           Logo mark (SVG). Favicons and app icons are generated from it.
src/assets/images/          Photos (optimized to AVIF/WebP automatically)
scripts/                    Project checks (contrast, pages, built output, slop, launch) and helpers
                            (logo wordmark and preview, placeholder photos)
tests/                      Playwright end-to-end and accessibility tests
```

**Shared files and this site's files.** The template's shared part is
`src/components/ui`, `src/components/layout`, `src/layouts`, `src/lib`,
`src/styles`, `scripts`, `tests`, the skills and this file: fix bugs there
at the root, keep them free of one business's content, and mention every
change to them in your summary (on the template's own demos they go back to
`main`). This site's part is `BRAND.md`, the values in `src/config`,
`src/pages`, `src/components/sections`, `src/data`, `src/assets` and the
legal texts.

### Hard rules (the checks enforce most of them)

0. **Standard UX and UI patterns only, nothing exotic:** only what every
   visitor already knows. The list of patterns to keep and to avoid is in the
   design-components skill ("Standard patterns only"). The site becomes
   unique through content, brand and its own sections built from familiar
   compositions, never through unusual interaction (no-ai-slop skill).
1. **Shared blocks, own sections.** Pages are made only of sections from
   `src/components/sections`, and sections only of blocks from
   `src/components/ui`. The blocks are shared and reused (design-components
   skill). The sections are this site's own: every new site gets sections
   designed for its content (design-sections skill), never the demo's, which
   are deleted. Never style a one-off element inside a page.
2. **No raw values in CSS.** Colors only via `var(--color-*)` from
   `theme.ts`; spacing via `var(--space-*)`; font sizes via `var(--text-*)`;
   fonts via `var(--font-family-*)`. No inline `style=""`. Stylelint and
   ESLint fail on raw colors, raw fonts and inline styles; spacing and font
   sizes are on you (review them).
3. **Every page is registered** in `src/config/pages.ts` and uses
   `BaseLayout` with its `path`. Max 10 content pages. Exactly one `<h1>` per
   page.
4. **Nothing from third-party CDNs.** Fonts come from npm (`@fontsource-variable/*`)
   through Astro's font API. Never add Google Fonts links, icon fonts, CDN
   scripts or tracking. Third-party content (maps, videos) only through a
   click-to-load facade like `MapEmbed`, an allowed frame in the CSP, and a
   privacy policy section. Social media: self-hosted images that link out
   (like the demo's `InstagramGallery`), no embed widgets.
5. **Icons:** only Phosphor via `<Icon name="..." />` (names at
   phosphoricons.com, type-checked). Never emoji as icons.
6. **Interactive components** (accordion, tabs, menu drawer, form fields)
   come from **ui-sdk** web components (`@ui-sdk/web`, beta,
   version pinned). Read `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`
   before adding one. Load their JavaScript lazily with
   `loadWhenNear()` from `src/lib/load-when-near.ts`, as the existing
   components do. Never hand-roll `role="dialog|tablist|menu|..."`.
7. **Accessibility is not optional:** WCAG 2.2 AA. Real labels on every form
   field, alt text on every meaningful image, visible focus, 44px touch
   targets, contrast checked by `npm run check:contrast`, light and dark mode
   (light-only only when `BRAND.md` records why). Light or dark always
   follows the visitor's system setting: no switch.
8. **Layouts use container queries** (`@container (min-width: …)`): `Container`
   is a size container. The stacked mobile layout is the default and must work
   on its own.
9. **Images** go in `src/assets/images` and are rendered with `<Media>`
   (responsive AVIF/WebP). The first big image of a page gets `priority`.
   Each image shows what its section is about, and no image appears twice
   on a page (`check:dist` fails). No fitting photo yet? Use a labelled
   placeholder (`scripts/placeholder-image.ts`), not an unrelated picture.
   Never change a fact (who is on the team, what a job was, where it was)
   to fit a photo: choose another photo or a placeholder.
10. **Copy is real.** No lorem ipsum, no invented facts, reviews, numbers or
    certifications.
    If you don't know a fact, ask, or leave a clearly marked `TODO:` in a
    code comment and tell the owner (`npm run check:launch` lists them; a
    `TODO:` visible on a page fails `check:slop`).
11. **Write in the website's language everywhere:** page slugs
    (`/leistungen/`), `pages.ts` titles and nav labels, `site.primaryCta`,
    alt text. Shared interface texts come from `src/config/ui-text.ts`;
    labels that belong to this site come from its pages or `src/data/`.
    Never hard-code a visible English string in a shared component.

### Commands

| Command                            | What it does                                                                                                                                                          |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run setup`                    | Install everything (first time only)                                                                                                                                  |
| `npm run dev`                      | Live preview at http://localhost:4321                                                                                                                                 |
| `npm run check`                    | Fast checks: skills sync, pages, contrast, types, lint, unused code                                                                                                   |
| `npm run check:slop`               | AI-slop check of fonts, colors, CSS and the built pages (after `npm run build`; also part of `verify`)                                                                |
| `npm run build`                    | Build the static site into `dist/`                                                                                                                                    |
| `npm run verify`                   | Everything: checks, build, built-output checks, HTML validation, end-to-end + accessibility tests, Lighthouse (95+ performance, 100 accessibility/best practices/SEO) |
| `npm run check:launch`             | Pre-launch checklist (placeholders gone, legal approved)                                                                                                              |
| `npm run format`                   | Auto-format all files                                                                                                                                                 |
| `npm run eval:triggers`            | Template maintainers: checks that a fresh agent loads the right skill for owner-style requests (`evals/`, costs API credits)                                          |
| `npm run eval:build -- <scenario>` | Template maintainers: a fresh agent builds a whole site from a brief in `evals/scenarios/`, graded by the checks (slow, costs API credits)                            |

**Definition of done:** `npm run verify` passes. Run it before you tell the
owner something is finished. If it fails, fix the cause (quality-check skill);
never weaken a check, threshold or lint rule to get green.

## 5. Changing the template itself

This section is for the template's maintainers, not for an owner's site.
Work on a branch and open a pull request; `main` is what new sites start
from. After changing `AGENTS.md` or a skill, run `npm run skills:sync`,
`npm run verify`, and `npm run eval:triggers`, and compare the routing
score with the last run. After a bigger change to the design or copy skills,
also run one `npm run eval:build` scenario and look at the site it built:
the checks can pass on a site that still looks generated. Keep the rules in
one place: a rule lives in one skill, and other files point to it.
