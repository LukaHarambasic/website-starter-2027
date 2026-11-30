---
name: design-critique
description: Reviews a finished page or the whole site like a design director (the 12 criteria, ranked findings, one fresh-eyes reviewer, before and after) and then refines it with one named move at a time - polish, quieter, bolder, distill, clarify or back to brand. Use before showing a finished page or site to the owner, after onboarding or a redesign, when asked for a design review or audit, and whenever the owner says the site looks boring, generic, busy, cluttered, confusing, unfinished or "not like us".
---

# Design critique and refinement

<!-- Merged from: impeccable (github.com/pbakaus/impeccable, Apache-2.0) skill/reference/critique.md, critique-rubric.md (P0-P3, design-specificity verdict), polish.md, bolder.md, quieter.md, distill.md, clarify.md; hallmark (github.com/nutlope/hallmark, MIT) references/gates.md § 6 reviews, review-finish.md (verdict first word, ranked findings, "what did the old page do better?"), SKILL.md Step 7 material ask; taste-skill (github.com/Leonxlnx/taste-skill, MIT) references/gate.md (checks before eyes, capped fix rounds, no self-declared pass). Adapted to this template: standard patterns, tokens, the 12 criteria in docs/design-standards.md, and an owner who is not a designer. -->

Two halves: **critique** (find what is wrong, ranked, with evidence) and
**refine** (fix it with one named move, without redesigning what works).
The yardstick is `docs/design-standards.md`; the rules are in no-ai-slop,
design-theme, design-components, design-pages, write-copy and typesetting.
This skill never introduces patterns those skills forbid: no new motion, no
unusual layouts, no colors or fonts outside `src/config/theme.ts`.

## 1. Checks before eyes

Machine checks first, so your attention goes to what a machine can't see:

```bash
npm run check && npm run build && npm run check:slop && npm run check:dist
```

Fix every error before judging. Then look at the real thing: `npm run dev`,
every page at 390 px and 1440 px, light and dark. Screenshots if your tools
allow; save them in the scratchpad, not in the repo.

## 2. Critique

### The specificity verdict (one sentence, first)

Before any detail: **could another business in the same trade use this page
unchanged**, with only the name swapped? Answer in one sentence and name the
most generic element. A page can pass every check and still fail here; that
is the most important finding there is.

Then the two **Vibe tests** from `BRAND.md` (format in
[vibe-brief.md](../brand-onboarding/vibe-brief.md)): the logo-covered test on
the first screen, and the identity test (does anything on the page belong to
"It is not"?). Every element that fails either one is a P1 at least. If
`BRAND.md` has no Vibe section, say so and run the vibe brief before
judging taste.

### The 12 criteria: the only score

Score each criterion of `docs/design-standards.md` pass, partial or fail,
per page you changed (and the home page), at 390 and 1440 px, light and
dark, using its test. No other scoring: points and totals on top of this
mostly measure the grader's mood. While checking, follow the main action
once on a phone with one thumb (wants to call or book now) and once as a
doubter comparing three businesses (looks for prices, proof, who answers);
note exactly what broke for them.

### Rank the findings

| Priority | Meaning                                                      |
| -------- | ------------------------------------------------------------ |
| **P0**   | Blocks the main action or states something untrue. Fix now.  |
| **P1**   | Costs trust or makes people call to ask. Fix before showing. |
| **P2**   | Noticeable, with a workaround. Fix if it's quick.            |
| **P3**   | Polish. Note it.                                             |

Unsure between two? Would a visitor phone to ask about it? Then it is at
least P1. A screen with nothing worth looking at (a heading adrift, an empty
half, a placeholder where the work should be) outranks any detail.

**Missing material is not a finding.** What `BRAND.md` lists under "Material
on hand: absent" (photos, reviews, a price list) goes into the material ask
at the end, never into the findings, and never gets filled with something
invented or a placeholder grid.

### One fresh review

When your tools can start a subagent, hand the review to one that has **no
conversation history**, once per critique: a reviewer that read your
transcript shares your optimism. Give it only the screenshots, the built
HTML of the page, `BRAND.md` and `docs/design-standards.md`, and this brief:

> You did not build this page and will not be told why anything is the way
> it is. Read the page, not the intent. First word: `ship` (nothing owed),
> `fix` (findings follow) or `rebuild` (the first screen fails the business
> wholesale). Then at most eight findings, ranked by cost to the visitor,
> one line each: the criterion or plain defect, where, what you would do.
> A direction you would not have chosen is not a finding, and neither is
> material that `BRAND.md` lists as absent. Name any heading that would pass
> unchanged on a competitor's site. Close with one line naming what must not
> be lost while fixing. Do not fix anything.

Act on its first word. Confirm or dismiss each finding with a reason; don't
argue a real one away. Don't run a second reviewer to grade your fixes:
check them yourself against the criteria.

### Keep the paperwork small

The site is the product, not the review. Findings go in the chat (or in
`docs/design-review.md` only when the maintainer asks for a written review),
one line each: priority, criterion, where, the fix. Spend the effort on the
pages; a review longer than the change it led to is a sign of the wrong
balance.

### Before and after

After a redesign or a big refinement, compare the before and after
screenshots at the same widths and add one answer: **what did the old page
do better?** Anything a visitor could do, read or find before that is harder
now is a P1. If nothing, say so.

## 3. Refine: one move at a time

Match the problem (or the owner's words) to one move. Do one move per pass,
show it, then decide the next. **Scope is sovereign:** touch only what the
move targets; everything else stays exactly as it is.

| The owner says / you found                                  | Move                                                      |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| "Almost there", before launch, small inconsistencies        | **Polish**                                                |
| "Too much", "loud", "busy", "overwhelming"                  | **Quieter**                                               |
| "Boring", "flat", "could be anyone", "generic"              | **Bolder**, then **back to brand** if it's about material |
| "Cluttered", "too long", "what am I supposed to do?"        | **Distill**                                               |
| "I don't get it", "people keep asking us about …"           | **Clarify**                                               |
| "Doesn't feel like us", "not my business"                   | **Back to brand**                                         |
| "Looks like every other site", the rut from design-sections | **Rebuild sections**                                      |

### Polish

Refinement, never a hidden redesign. Classify each drift before fixing it:

- **Missing token:** the theme needs a reusable value (design-theme).
- **One-off:** an existing component or section should replace it
  (design-components, "Reuse, don't reinvent").
- **Conceptual mismatch:** a page works differently from the others (a
  different CTA wording, another way to show prices). Align it with the rest.
- **Local defect:** simply incomplete or inconsistent.

Fix the cause at the narrowest correct level, in this order: broken or
blocked actions and untrue content; missing states (form errors, thank-you,
404, empty map); hierarchy and phone layout; visual consistency (spacing
scale, icon weights, image ratios, one light treatment); cleanup. Don't
perfect one corner while the rest stays below the same bar.

### Quieter

Quiet is harder than loud. Find the intensity sources: saturated colors,
too many bold weights, too many boxes and borders, accents scattered
everywhere, everything the same large size. Then:

- Let neutrals do the work; the accent stays in its one role.
- Fewer weights (700 to 600, 600 to 500), hierarchy from size and space.
- Remove borders, boxes and tints that don't separate anything (plain items
  instead of cards when nothing links).
- Keep the one bold thing from `BRAND.md`; quiet everything around it.

Generic quiet is gray text on white, one weight and a grid of identical
cards. Restraint still needs a point of view. Never gray text on a colored
surface: use a darker shade of that color.

### Bolder

The reflex answer, more effects, is the opposite of bold: reject it first.
A section usually reads flat because it opts out of what the rest of the
site already does well.

- **Amplify what the system already owns:** the display type at full size,
  the signature color band, the strongest real photo set big. No new colors,
  fonts, radii, shadows or motion; if the theme truly can't express it, ask
  the owner and name the exact addition.
- **Commit, then clarify:** make one decisive move completely, then quiet
  everything around it. If every element got louder, the page got flatter.
- **The skeleton test:** blur the text away. Does the structure still say
  what the section is and what matters most? If it only works once the
  words return, the boldness is only in the font size.
- Very often "boring" means **missing material**: no real photo, no number,
  no story. Then the move is back to brand, and the fix is asking the owner.

### Distill

Strip to the essence. One job per page, one primary action.

- Remove repeated facts (each fact once, where it does its job), intros
  that restate their heading, secondary buttons nobody needs.
- Merge thin sections; replace boxes with plain items and spacing.
- Long FAQ or service lists: keep the questions customers really ask.
- Expect to cut good things to make room for the main thing.

### Clarify

Rewrite text so visitors know what it is, what matters and what to do
next (write-copy skill for the voice). For every state decide: the one fact
needed now, the next action, the context that changes the decision, the
right tone. Say each idea once. Button labels name what happens. Errors say
what failed and how to fix it. Ask before changing a price, a legal
statement or a trade term.

### Rebuild sections

When the shape is the problem (the page follows the generated skeleton, or
looks like the demo or another site from this template), words won't fix
it. Re-plan the affected sections with the design-sections skill: a
different hero posture, different compositions for the offer and the
proof, one signature section. Keep the content and the facts; change how
they are shown. Then compare before and after.

### Back to brand

The site is generic because the input is. Re-read `BRAND.md`, run the
mirror test (no-ai-slop) and the design-theme material sentence, and ask
the owner for the one thing that would make the biggest difference: a photo
of the shop front, a real price, a customer's words, the founding story.
Never fill the gap with invented detail or a new effect.

## 4. Finish

- **Capped rounds:** at most three fix rounds per page. If something still
  fails, report it honestly as open, with the reason. Never declare a pass
  you didn't verify.
- Run `npm run verify` (quality-check skill).
- **Tell the owner in plain words** (their language, `AGENTS.md` section 1):
  the three most important changes, one sentence each, framed as what it
  means for their visitors.
- **The material ask:** list every placeholder and open `TODO:` with what
  belongs there (`npm run check:launch` lists them), then name the **one**
  piece of material that would improve the site most ("A photo of your shop
  front from across the street would do more for the home page than any
  design change").
- Record decisions and open findings in `BRAND.md` ("Visual direction",
  "Open questions for the owner").
