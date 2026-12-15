<!-- Source: Felix Haas (Lovable), "How To Prompt High-End Websites In Lovable" and his speaker-site prompt (X, May 2026): reframe the product as an identity, give a philosophy instead of a spec, name real references, add one unusual test. Adapted: no motion libraries, no awards-level hype, references are principles to take and never layouts to copy. Lovable's design-guidance docs: show a few directions when the vibe is open. -->

# Vibe brief

The vibe brief is the short creative brief every later design decision is
measured against: theme, sections, photos, copy, critique. It answers
**"what is it like to meet this business?"** in a way that is specific
enough to say no to things. "Clean, modern, professional" says nothing; every
site on the web is that.

It is a lens for you, never copy for the site. The identity sentence never
appears on a page as text.

## When

Interview step 7 (look and feel). The facts, the audience, the story and the
voice are known by then, so the directions below can be grounded in them.

## 1. Ask what they want, and what they don't (one message)

Owners rarely talk in design terms, but everyone can name a feeling, point
at something they like and say what they can't stand. Ask for exactly that,
in one friendly message, with examples so nobody faces a blank page:

1. **Words:** "Give me three to five words for how your website should
   feel." Offer a handful to pick from, written for their business (for a
   joinery: _calm, honest, warm, precise, down-to-earth, crafted, bright,
   plain-spoken_), and accept their own.
2. **Direction:** "If your business were a place, what would it be like to
   walk in?" Or: "Quieter or louder? Traditional or new? Warm or cool?"
   (three quick either-or pairs; "in between" is a fine answer).
3. **Inspiration:** "Which **shop, café, practice, workshop or place**
   (any kind of business, anywhere) feels the way you'd like yours to
   feel?" and "Any **websites, brands, magazines, packaging**, even a film
   or a street, you like the look of? Say in one sentence what you like."
   Screenshots, links and photos all work. Ask for their own **shop front,
   van, flyer, price list or signage** too: the real, physical brand is the
   best reference there is.
4. **What they don't want:** "What should it definitely **not** feel
   like?" Words (_cheap, corporate, cold, cute, pushy, trendy_), colors
   they dislike, websites they find off-putting, or the look of a
   competitor they don't want to be confused with. This is as valuable as
   everything above: it rules things out early.

Accept rough answers, voice notes and "no idea". Write their words down
exactly; they go into BRAND.md. Read what they send and extract
**principles**, not layouts: "the price list is on the wall, plain and big",
"the photos are of the staff, not of products", "nothing is shouting". Never
copy a competitor's layout, wording or photos.

Play it back in two sentences before you design anything ("So: calm,
honest and a bit old-fashioned, like the hardware shop on the corner, and
nothing that looks like a startup or a discount store. Right?").

## 2. Work out three directions (for you, before you build)

Write **three directions** from their answers. They must be **very
different from each other** and **each faithful to the input**: all three
use the owner's words and respect every "don't want", but they read those
words differently. "Warm and honest" can be the kitchen table, the
workshop bench or the market stall. Three shades of the same calm look is
one direction, not three. Vary at least: the identity picture, the color
strategy (restrained, committed, full palette; see design-theme), the font
pairing and how loud the page is.

Each direction has:

1. **Identity sentence**: what meeting this business is like, as a picture
   from real life. "A master electrician explaining things at your kitchen
   table." "The back room of a bakery at five in the morning." Not an
   adjective list.
2. **It is not**: the thing a visitor might expect and will not get. "Not a
   showroom, not a sales call." It always covers the owner's "don't want".
3. **Three references**: real, named, specific, **one from outside the
   trade** (a shop, a place, a printed object, a brand from another field).
   For each: **take** one principle, **leave** one thing. "Stiftung Warentest
   reports: take the itemised plain facts and the honest verdict; leave the
   dryness." Never "like Apple". Never an adjective in place of a reference.
4. **Material sketch** in words from the trade's own objects (see the
   "material sentence" in design-theme): colors, the feel of the type, how
   photos are treated.
5. **A real palette and font pair**: four to six colors by role (background,
   text, buttons, accent) with the object each comes from, and two
   Fontsource fonts. Text on background and button text on the button color
   reach 4.5:1. Run the design-theme rut and mirror tests and the
   no-ai-slop font and color rules on each.
6. **A sample headline** and two or three sentences for their home page, in
   their voice, with real facts only.
7. **The one bold thing** this direction would be remembered for.

## 3. Show each direction as a brand one-pager (they pick one)

Turn each direction into a **one-page brand sheet**: not a website, not a
homepage mock-up, just one page that shows the feeling. Start from
[brand-sheet.html](brand-sheet.html):

1. Install the six candidate fonts
   (`npm install @fontsource-variable/<package>`); the chosen pair stays,
   the others are uninstalled after the pick.
2. Copy the template to `.brand-directions/a.html`, `b.html`, `c.html`
   (the folder is git-ignored, never part of the site), fill in every
   `{{...}}` in the owner's language and set the palette, radius and
   heading weight in `:root`. The sheet shows: name set in the display
   font, identity sentence, it is / it is not, their words, color swatches
   with the real objects, type specimen with the sample headline and text,
   one button and link in use, how photos look, the references and the bold
   thing. Leave out anything you would have to invent.
3. Show them: take a full-page screenshot of each sheet with Playwright
   (deviceScaleFactor 2) and send the three images, or send the HTML files
   if their app renders them, or open them in the browser on their
   computer. Present them side by side in one message: one line per
   direction (its name and what makes it different), your recommendation
   ("I'd start with B, because…") and the question.
4. They **pick one**. Mixing is allowed only as an adjustment of the chosen
   one ("B, but with A's green"): update that sheet and show it again
   instead of starting over. If none fits, ask what is wrong with the
   closest one and make one new round of three; their reaction ("too dark",
   "too fancy") is the most useful input you will get.
5. Keep the chosen sheet as the starting point for design-theme (palette,
   fonts, radius) and for the logo; its exact values go into BRAND.md
   under "Visual direction".

## 4. Write it into BRAND.md ("Vibe" section, before "Visual direction")

```
## Vibe

- **It is:** <identity sentence, from real life>
- **It is not:** <what a visitor might expect and won't get>
- **References:** <3 to 5, each: name, take, leave; at least one outside the trade>
- **Principles:** <2 to 4 lines on how it should behave, as a philosophy, not a feature list: "facts before flourish", "photos of people, not of things", "the page never raises its voice">
- **Tests:** the logo-covered test and the first-screen test (below)
- **The owner's words:** <their adjectives, inspiration and "don't want", quoted>
- **Chosen direction:** <letter and name, and how they reacted to the three, quoted>
```

## 5. Two tests every later step uses

- **Logo-covered test:** cover the logo and the name on the first screen.
  Would the owner still recognise the site as theirs, and would a visitor
  know what kind of place this is and who it is for? If not, it's generic.
- **Identity test:** read the "It is" and "It is not" lines, then look at the
  page. Does anything on it belong to the "It is not"? Each such element is
  a finding.

(Haas's equivalent is the odd line "it should sound good even on mute": a
test no spec could state. Add one of your own per site if it comes naturally,
for example "it should feel right with the photos gone", and record it under
"Tests".)

## What not to take over

Named motion libraries, smooth-scroll tricks, "awwwards-level", "blow their
mind": they clash with this template's standard-patterns rule, its speed
and accessibility targets, and the core principle (authentic before
impressive). The quality bar here is: would the owner say it to a customer
standing in front of them?
