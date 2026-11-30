# Inspiration report: impeccable, taste-skill, hallmark

Three open-source design skills for coding agents, read on 2026-11-30 to find
what helps this template produce small-business sites that look like the
owner's own and not like every other AI-made site. Only ideas that fit a
static, 1 to 10 page site for a non-technical owner were adopted. Every
adopted rule carries a source comment (`<!-- Source: … -->` in Markdown, a
`"source"` field in `banned-patterns.json`).

| Repository                                                      | Commit read | License    | What it is                                                                                                                        |
| --------------------------------------------------------------- | ----------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable)     | `e133001`   | Apache-2.0 | A large design skill with ~20 commands (critique, polish, bolder, quieter…), a Rust anti-pattern detector and live browser tools. |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `952435f`   | MIT        | "tasteskill 2.5": company websites built by kind of business, a copy lint, a browser gate and a stock photo library.              |
| [nutlope/hallmark](https://github.com/nutlope/hallmark)         | `04977e1`   | MIT        | Pages that "look made, not generated": a non-waivable floor, ~50 named themes dealt at random, a lint with 80+ numbered gates.    |

No file was copied. Rules were rewritten for this project's voice, scale and
tools.

## 1. What all three agree on (common patterns)

These show up in all three, so they are the strongest signal. Most were
already in this template; new ones are marked **new**.

1. **The model's average is the enemy.** All three start from the same
   diagnosis as our no-ai-slop skill: models converge on one look and one
   voice. The fix is always input the model can't invent (real material)
   plus explicit bans on the defaults.
2. **Real material first, and say what is missing.** impeccable's PRODUCT.md
   has "Evidence on hand" with _stated absences_; hallmark's Shape step lists
   _real / pictures / absent_; taste-skill writes a fact sheet before any
   copy and marks assumed facts `data-assumed`. **New here:** a "Material on
   hand" section in `BRAND.md` written during onboarding, including what we
   do _not_ have, so no later session fills the gap with invented proof.
3. **The same ban list.** Inter and friends, purple-blue gradients, gradient
   text, glass, glows, eyebrow labels, 01/02/03 markers, icon-tile card
   grids, side-stripe borders, emoji icons, bounce easing, fade-up on every
   section, stat strips, "Learn more", buzzwords. We already ban all of these.
4. **The eyebrow is the clearest tell.** impeccable: "a ban, not a default:
   no brief earns it back"; hallmark makes it a non-waivable house rule. We
   already warn on all-caps and tracking; the skill text now says it plainly.
5. **The cream + serif + terracotta look is spent.** impeccable calls it
   Claude's own "measured rendition prior" for warm, family and bookish
   subjects; hallmark gate 65 detects it; taste-skill lists it among the
   defaults. Our stock-palette warning existed; **new:** the design-theme
   skill now says what to do (move the accent first, the paper second, the
   display face last).
6. **A specificity test.** impeccable "could an unrelated product use it
   unchanged?", taste-skill "a rival's name in the h1" and "nine other
   trades", hallmark "mirror test" and "only this business". Our swap test
   covered copy. **New:** the same test for design decisions (would the
   bakery two streets away get the same tokens and page shape?).
7. **A fresh reviewer.** impeccable and hallmark both hand the finished page
   to a reviewer _without the conversation_, because "a reviewer that
   inherits your transcript inherits your framing, your optimism". **New**
   as an optional step in the no-ai-slop final review.
8. **One signature, everything else calm.** hallmark's "signature",
   taste-skill's "one type moment", impeccable's "one authored moment". We
   already have "the one bold thing" in `BRAND.md`.
9. **Facts once, worded the same everywhere.** hallmark gate 69 (the echo),
   taste-skill `fact-agree`. We already have design standard C6.

## 2. What each one does best (specialised patterns)

### impeccable

- **Visitor modes:** Persuade (landing), Operate (app), Read (docs),
  Experience (portfolio); ambition scales with the mode. A small-business
  site is Persuade for the home page and Read for About and legal pages.
  Useful framing; not adopted as a mechanism.
- **Direction derivation:** name the page "this category always ships" and
  its predictable opposite (both are "the rut"), then list seven artifacts,
  places or rituals from the audience's world. Adopted in a light form in
  design-theme (the material sentence asks for objects from the trade).
- **Colour strategy before colours:** Restrained, Committed, Full palette,
  Drenched. **Adopted** in design-theme; small businesses default to
  Restrained or Committed.
- **Browser surfaces** (`::selection`, caret, focus ring, tabular numbers)
  as "the cheapest signal a page was built". Already in `global.css`.
- **The detector** (`crates/`): numeric thresholds for side tabs, cream
  backgrounds, gray on colour, monotonous spacing, flat type hierarchy.
  Most need computed styles; our CSS-level rules already cover the static
  half. Hard offset shadow **adopted** as a CSS rule.
- Not adopted: the Rust engine, live editing, image-generated comps, random
  concept rolls, the decision page server, Nielsen scoring (our 12-criterion
  rubric in `docs/design-standards.md` fits better).

### taste-skill

- **Copy tells in two generations.** The second generation "looks like good
  copy, which is why it survives review": virtue words (a page calling
  itself honest or calm), invented specifics, the origin template, the
  default cast of names, process talk ("Below you'll find"), stat strips,
  two-fragment headings ("Twelve rooms. Three ways to stay."), contrast
  frames and their substitutes ("rather than", "instead of"), negation runs,
  footer sign-offs, perfect evenness. **Adopted** in no-ai-slop, several as
  machine rules. Highly relevant: this template's own push for "honest,
  authentic" copy invites exactly the virtue-word tell.
- **The over-correction table:** every ban breeds a new tic (no em dashes →
  comma splices; no hype → "quietly", "honest"; be specific → invented
  numbers). **Adopted.**
- **Device budgets:** a device is fine once, a tell when repeated. **Adopted**
  as an optional `max` per rule in `banned-patterns.json`, counted per page.
- **Twelve copy registers** with a trade table (sensory present tense for a
  café, refusal and narrowness for a repair shop, facts only for
  professional services). **Adopted** as `write-copy/voice-registers.md`,
  replacing the generic "warm / calm / bold / playful" tone options.
- **Copy moves:** h1 forms ("Bakery on Mill Street, Leith"), About pages that
  open on a dated moment and end in a modest present tense, values as
  behaviours with numbers, the "plain zone" for prices and FAQ. **Adopted**
  in the new write-copy skill.
- **Six questions that sharpen copy** (who switched to you from what; the
  one number you'd bet on; the common objection; what you're bad at; a
  strange true detail; real customer messages). **Adopted** in
  story-prompts.
- **Photo shot list and trade clichés** (shopfront straight on, the room from
  the door, hands at work; no latte art from above). **Adopted** in the photo
  guide.
- **The kind of business decides the page** (place, service, product). Merged
  with hallmark's job anatomy below.
- Not adopted: hover lifts, hero entrance animations and "dealt moments"
  (our motion rule forbids them), one section per screen, stock photo
  library, no house numbers or real phone formats (meant for fictional
  demos, wrong for local SEO), the 11,500-line browser checker.

### hallmark

- **The visitor's job sets the page anatomy** (`references/anatomy.md`):
  book, visit, buy, hire, join each have their own action placement, their
  own sections and their own ending, "drawn from about fifty real
  independent sites". "Proof comes in the category's own form, never a
  generic band of numbers." "The nav carries the job's own action word."
  **Adopted** as a table in design-pages, together with taste-skill's
  "visit block early for places".
- **The stock close:** an email sign-up as the last section is right for
  about one page in five; end on what the visitor came to do. **Adopted.**
- **Material sentence for a theme:** each theme describes its palette in
  words from its world ("Tangerine is ear tag and baler twine") and says
  what it is not. **Adopted** in the design-theme token plan.
- **Imagery rules:** the deletion test (remove the picture: does the page
  lose a fact?), one subject per frame, a photo never stands in for a
  customer or testimonial, a team you have no photos of is set in type
  rather than shown as a row of empty frames. **Adopted** in no-ai-slop.
- **Pre-emit critique** on six axes (Philosophy, Hierarchy, Execution,
  Specificity, Restraint, Variety). Our 12 criteria already cover it; the
  "Specificity" axis became the design mirror test.
- **Floor items** like `overflow-x: clip`, no `100vw`, `minmax(0, 1fr)` for
  image tracks. `100vw` **adopted** as a CSS warning; the rest is already
  handled by `Container` and the layout tests.
- Not adopted: random theme dealing with a build log (our variety comes from
  each owner's real business, not dice), Wikimedia stock photos, CDN fonts,
  the CSS "stamp", waiver comments, a 450-word page cap (wrong for About and
  service pages), banning every en dash (correct German typography).

## 3. Disagreements and how we resolved them

| Topic                 | Their position                                                                                             | Ours                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Motion                | taste-skill requires hover lifts, image zoom and a hero entrance; impeccable allows "one authored moment". | State feedback only (design-components). Visitors of a plumber's site need no choreography. |
| Variety across builds | hallmark and taste-skill deal themes at random with a history log; impeccable rolls a concept seed.        | Variety comes from the owner's real facts, photos and voice, plus the design mirror test.   |
| Photos                | hallmark and taste-skill ship stock libraries for stand-ins.                                               | Owner photos or a labelled placeholder (`scripts/placeholder-image.ts`), never stock.       |
| Fraunces, Newsreader  | taste-skill pairs Fraunces with bakeries; impeccable lists it as a reflex font.                            | Kept as a warning: allowed with a reason in `BRAND.md`.                                     |
| Dashes                | hallmark fails every em and en dash.                                                                       | Em dash warns; spaced en dash is correct German and ranges need en dashes.                  |
| Navigation            | hallmark gate 42 flags the standard nav (logo left, links, button right) as "chrome by reflex".            | Standard header is a hard rule here (AGENTS.md rule 0): familiarity beats novelty.          |
| Word budgets          | hallmark: 80 words per screen, 450 per page; taste-skill: 44 to 47 per screen.                             | Not adopted as limits; sentence and lede lengths in design-pages already keep pages lean.   |

## 4. What changed in this repository

Two new skills carry the parts that make each repository great, merged and
cut down to what a static small-business site needs:

- **write-copy** (new skill, mostly taste-skill): fact sheet before writing,
  a voice card with one of seven registers (`voice-registers.md`, with a
  trade table), the move for each part of a page (hero forms, headings,
  services, About story, proof, the plain zone for prices and FAQ, buttons,
  microcopy, footer), and four review tests (rival's name, hallmark's
  "three tests a line", across the counter, fresh reader). It took over the
  copy section of design-pages, which now only points to it.
- **design-critique** (new skill, mostly impeccable and hallmark): checks
  before eyes, a one-sentence specificity verdict, the 12 criteria as the
  only score, P0 to P3 findings, one fresh-eyes reviewer brief with a
  first-word verdict, a before-and-after
  question ("what did the old page do better?"), then one refine move at a
  time (polish, quieter, bolder, distill, clarify, back to brand) chosen
  from the owner's own words, capped fix rounds and the closing material
  ask.

Changes to existing files:

| File                                               | Change                                                                                                                                                                                                                                              | Source                            |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `AGENTS.md`                                        | write-copy and design-critique in the skill table                                                                                                                                                                                                   |                                   |
| `.agents/skills/no-ai-slop/SKILL.md`               | Newer copy tells, over-correction table, imagery rules, design mirror test, fresh reviewer, checklist items                                                                                                                                         | taste-skill, hallmark, impeccable |
| `.agents/skills/no-ai-slop/banned-patterns.json`   | 13 new rules (virtue words, process talk, reveals, -ing riders, puffery, contrast frames, negation runs, two-fragment headings, "since" repeats, exclamation marks, offset shadow, `100vw`, SVG grain), 4 reflex fonts and a `source` field on each | taste-skill, hallmark, impeccable |
| `scripts/check-slop.ts`                            | Optional `max` per rule: a device is fine up to its budget per page                                                                                                                                                                                 | taste-skill (device budgets)      |
| `.agents/skills/design-theme/SKILL.md`             | Color strategy, material sentence, the rut, the spent warm look                                                                                                                                                                                     | impeccable, hallmark              |
| `.agents/skills/design-pages/SKILL.md`             | Page anatomy by visitor job and how pages end; copy section moved to write-copy                                                                                                                                                                     | hallmark, taste-skill             |
| `.agents/skills/brand-onboarding/SKILL.md`         | Tone step uses the registers; "Material on hand" section in BRAND.md                                                                                                                                                                                | taste-skill, impeccable, hallmark |
| `.agents/skills/brand-onboarding/story-prompts.md` | Six questions that sharpen the copy                                                                                                                                                                                                                 | taste-skill                       |
| `.agents/skills/brand-onboarding/photo-guide.md`   | Shot list, one light, trade clichés                                                                                                                                                                                                                 | taste-skill, hallmark             |
| `.agents/skills/no-ai-slop/references.md`          | The three repositories as sources, with the disagreements above                                                                                                                                                                                     | all three                         |

## 5. Ideas left for later

- **Cross-page fact check** (taste-skill `fact-agree`, hallmark gate 69): a
  script that extracts phone numbers, opening hours and prices from `dist/`
  and flags two different values for the same thing. Real value for small
  sites where hours drift; worth its own small change.
- **Render-level checks** that need a browser (accent share of the first
  screen, words per screen, heading spacing, section gaps). These belong in
  the Playwright suite, not in `check-slop`.
- **`BRAND.md` demo:** add the "Material on hand" section to the Brightfield
  demo once the current uncommitted demo edits are settled.

## 6. After the first test run (2026-11-30)

Two sessions applied the new skills to both demos (branches
`claude/demo-brightfield-skills-b46886` and
`claude/demo-holtkamp-skills-58bd5b`, write-ups in `docs/before-after/`
there). The gains were small: the screenshots barely changed, because only
words could change, both demos had been reviewed the day before, and the
remaining gaps need real material. The runs also exposed rules that fought
each other. Fixed on `main`:

- "Each fact once per page" now names its two exceptions: FAQ answers
  restate a fact (they are read on their own) and the closing band repeats
  the main action. The closing band no longer has to restate the hero's
  promise, and the About page no longer has to repeat the home lede.
- h1 length "about 4 to 12 words" instead of 4 to 9.
- `Stats` only on pages whose hero has no proof list.
- Missing material listed as absent in `BRAND.md` is not a finding, for the
  fresh reviewer too.
- The virtue-word rule now catches "honestly", "an honest assessment",
  "transparent prices", "sagen Ihnen ehrlich", "ehrliche Termine", and the
  check also scans meta descriptions. The "since [year]" budget no longer
  counts ordinary German "seit 1987" in a story. The page `<title>` is
  checked on its own, without budgets (fix taken from the Holtkamp run).
- design-theme: lighten dark-mode `primary` only to about 5 to 7:1 (it
  turned mint and salmon), and check fonts for slashed zeros.
- design-critique is lighter: the six-axis score and the four persona
  walk-throughs are gone (two quick walk-throughs remain inside the 12
  criteria), one fresh review per critique, findings in the chat, and a
  rule that the review stays smaller than the change.

Still open: boxed testimonials that nobody can click (component), a
dedicated reviews link instead of the map URL, the "Most chosen" pricing
label (fixed on the Brightfield branch), and letting a critique change
structure rather than only words.

## 7. Own sections per site (2026-11-30)

A fresh solar demo built from scratch with the updated skills still looked
like the first demo: the words were new, the page was not. The cause was
the template, not the copy skills: every site was assembled from the same
14 prebuilt sections, each with one layout, in an order design-pages fixed.

Now the blocks in `src/components/ui` stay shared (with the contact form
moved into a `ContactForm` block), and the sections are each site's own.
The new **design-sections** skill takes hallmark's hero postures,
compositions and variety rules, taste-skill's photo compositions for
places, and impeccable's squint and skeleton tests, limited to familiar
patterns. It names the generated skeleton ("the rut") so agents can avoid
it. The demo's sections are marked `@demo-section`; `npm run check:launch`
lists them until a new site has replaced them. design-pages no longer
prescribes a home-page order, and design-critique gained a "rebuild
sections" move.

## 8. Two fresh demos with their own sections (2026-11-30)

Two sessions built demos from scratch under the new approach, without
reading the existing demos: Ollerenshaw Solar (Nottingham, English; branch
`claude/demo-fresh-solar-3e62e7`, rebuilt from an old-sections baseline)
and Brüning Backstein (a Maurer for old brick houses in Bremen, German;
branch `claude/demo-fresh-maurer-623438`). Both now look like their own
business: a price list as the solar hero and a meter-record table as its
signature; a big-type statement hero, a "Dringend oder Optik?" damage table
and a dated job log for the Maurer. Both runs passed `npm run verify`.

Shared fixes brought to `main` from both branches: form labels in the HTML
before the script loads (accessibility), checkbox groups and photo uploads
in `FormField` and `ContactForm` (address, postcode, custom button text),
`Section` `rule`, a `--text-display` size for one type moment, an address
helper for countries that write the postcode last, a footer without an
empty social row, `hyphens: manual` on section ledes, a self-contained
`LegalPage`, a neutral `Columns` block, corrected `check:launch` markers,
and two test fixes.

Skill learnings applied: fonts converge across sites too (both chose Sofia
Sans), so design-theme now finds the face in the business's own lettering
and the slop check warns on the converging picks; examples in the skills no
longer point at the solar demo; the closing band is fine when it does the
job; Statement and Index heroes keep the action above the fold on phones;
variety is also checked across a site's pages; reviews never link to a map;
site-specific labels live with the site, not in `ui-text.ts`; UK company
details and fresh legal pages are covered; the "since [year]" budget skips
"with us since 2021".

Still open: one token serves links and button fills, so a deep brand color
can't be a button on a dark band (a "button on dark" token would fix it);
`site.legal` is shaped for German law.
