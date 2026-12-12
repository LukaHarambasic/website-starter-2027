# Design standards for small-business sites

The rubric used to review sites built from this template. Each criterion says
what "good" looks like and gives one concrete test. The skills in
`.agents/skills/` hold the working rules; this page is the yardstick they
point to. Sources are listed at the end (researched November 2026).

Score each criterion **pass**, **partial** or **fail** per page, at 390 px and
1440 px wide, in light and dark mode.

## 1. The first screen answers "what, where, and what do I do next"

- **Good:** the h1 names the outcome and the place. The lede has one or two
  sentences (about 30 words at most) that say who does it and for whom. The
  primary button sits above the fold on a 390 × 844 phone. Visitors decide
  in the first 10 seconds whether to stay (NN/g 2011; NN/g homepage
  principles 2024).
- **Good, too:** at 1440 × 900 the first screen reads as one composition:
  the strongest photo is on it (not below the fold under a headline and a
  fact list), no quarter of it is left empty, and the h1 is not set so
  large that it fills half the screen on its own.
- **Test:** cover everything below the first screen. Can a stranger say
  what the business does, where, and what the button will do? Does the lede
  wrap to 4 lines or fewer at 1440 px? At 1440 × 900, is the page's main
  photo visible and is any quarter of the screen empty?

## 2. One primary action, repeated, plus a phone number one tap away

- **Good:** the same verb-plus-object label in the header, the hero and the
  closing band ("Get a free quote", "Bauvorhaben besprechen"). On phones a
  `tel:` link is reachable from the header on every page, because local
  customers call (web.dev "Click to call"). Secondary actions look lighter.
  No "Learn more" or "Get started" (NN/g 2017).
- **Test:** count the distinct primary labels on a page (target 1). At
  390 px, is a tap-to-call link visible without opening the menu?

## 3. Proof is specific, sourced and placed next to the decision

- **Good:** numbers with units, sources and dates (“4.8 / 5 from 96
  reviews, October 2026”, “212 kitchens fitted since 2014”), named reviewers with
  place and date, a named person who answers. Proof sits beside the button
  at body-text size, not in 14 px grey. Each fact appears where it does its
  job; a stat row does not repeat the sentence above it (CXL credibility
  checklist; NN/g "About us" 2019).
- **Test:** the swap test (put a competitor's name in). Any proof line that
  survives is generic. Any number that appears twice on a page is padding,
  except in an FAQ answer, which is read on its own (write-copy skill).

## 4. Images carry information

- **Good:** every image shows what its heading talks about: the battery in
  the battery section, the people in the "who you deal with" section. No
  photo appears twice on a page. Until real photos arrive, an honest,
  labelled placeholder (`scripts/placeholder-image.ts`) is better than a
  pretty but unrelated picture. Decorative filler slows scanning, most of
  all in zigzag layouts (NN/g zigzag 2017; NN/g photos as content; Nielsen
  2023).
- **Test:** cover the headings and look only at the images. Can you tell
  which section is which? `npm run check:dist` fails on a repeated image.

## 5. Copy is plain, front-loaded and sounds like the owner

- **Good:** sentences under 20 words (GOV.UK sets 25 as the hard limit;
  comprehension falls sharply above it), paragraphs of 2 to 4 sentences,
  headings that predict the content and front-load key words, the owner's
  own phrases, honest limits ("what we don't do"). No buzzwords or
  templates (no-ai-slop skill; GOV.UK writing guidance).
- **Test:** read each section aloud as the owner. Would they say it to a
  customer at the door? Does every heading still make sense on its own?

## 6. Facts agree everywhere

- **Good:** the same price, time frame, title, count and reason on every
  page and in `BRAND.md`. Consumer prices are shown including VAT, as German
  price law requires (PAngV); business prices may add "plus VAT". A promise
  in a lede ("every project says what went wrong") is kept by the content
  below it (NN/g "Trust or bust": costs disclosed, content complete).
- **Test:** list every number and job title on the site and compare them
  with `BRAND.md`. Every mismatch is a finding.

## 7. Typography has clear tiers and calm text

- **Good:** three size tiers per section (heading, lede, body), body at
  16 px or more, running text 45 to 75 characters per line, display
  headlines of 2 to 4 lines. Ledes and headings are never hyphenated.
  English running text is not hyphenated; German may be. Key facts
  (prices, bullets) are never smaller than the prose around them
  (Butterick; Bringhurst; NN/g visual hierarchy 2021; WCAG 1.4.12).
- **Test:** squint at the page. Do heading, lede, body and button read in
  that order? Are there broken words in the hero lede at 390 px?

## 8. Rhythm comes from content, not from cards and stripes

- **Good:** section shapes follow their content: prices look like a price
  list, a team looks like people, an FAQ is an accordion. Cards only for
  items that are clickable or compared side by side; plain items are
  separated by space and a hairline (Dave Rupert, "Pitfalls of card UIs").
  Gaps between sections stay even: two sections with the same background
  never stack into a double gap. At most three image-and-text rows in a
  zigzag.
- **Test:** scroll the page at 1440 px with your eyes half closed. Do
  you see the same "heading, lede, three boxes" shape more than twice?
  Is any vertical gap visibly larger than the others?

## 9. Familiar patterns, forms and contact

- **Good:** standard header, footer and form (design-components skill).
  Labels above fields, 3 to 5 fields, "(optional)" on optional ones, the
  phone number, address and hours beside the form, the reply time stated
  (Baymard form research; GOV.UK question pages; NN/g contact pages 2019).
  Embedded maps load on click and never clip their own content.
- **Test:** fill in the form on a phone with one thumb. Is any text cut off,
  overlapping or duplicated in the contact block?

## 10. Phones first

- **Good:** the stacked layout is designed, not just squeezed. Stat rows
  sit two per row, cards have tighter padding, buttons are full width, no
  horizontal scrolling at 320 px, touch targets at least 44 px.
- **Test:** at 390 px, does any single section take more than one screen
  height for four short items? Does anything overflow at 320 px?

## 11. Dark mode is composed, not inverted

- **Good:** the brand hue survives (brick stays brick, not salmon; deep
  green does not turn into mint), surfaces get lighter as they rise,
  illustrations and photos sit comfortably on dark backgrounds, every pair
  passes `npm run check:contrast` (NN/g dark mode 2023; Apple HIG; Material
  dark theme).
- **Test:** put light and dark screenshots side by side. Would a customer
  recognise the same business?

## 12. Nothing reads as machine-made

- **Good:** no AI tells in type, colour, layout, motion or copy, and a slop
  score of zero (no-ai-slop skill, `npm run check:slop`). The site looks
  decided: one bold element, everything else calm.
- **Test:** the no-ai-slop final review.

## Sources

- NN/g: Nielsen, "How long do users stay on web pages?" (2011); Wang,
  "Homepage design: 5 fundamental principles" (2024); Flaherty, "Zigzag
  image–text layouts make scanning less efficient" (2017); Pernice,
  "F-shaped pattern" (2017, reviewed 2026) and "Layer-cake pattern" (2019);
  Kaley, "Contact us page guidelines" (2019); Kaley and Nielsen, "About us
  information on websites" (2019); Nielsen, "Photos as web content"
  (reviewed 2026); Harley and Flaherty, "'Get Started' stops users" (2017);
  Gordon, "Visual hierarchy in UX" (2021); Kohler and Zhang, "Dark mode:
  how users think about it" (2023); Laubheimer, "Sticky headers" (2021).
- Baymard Institute: "Inline form validation" (2024); "Mark both required
  and optional fields" (2018/2021); "Place labels above the field" (2013).
- GOV.UK: "Writing for GOV.UK" guidance (clear language, clear structure,
  links, user needs); Vincent, "Sentence length: why 25 words is our
  limit" (2014); Design System "Question pages".
- Typography: Butterick, _Practical Typography_; Bringhurst, _The Elements
  of Typographic Style_ (via webtypography.net); W3C, "Understanding SC
  1.4.12 Text spacing".
- Rhythm: Dave Rupert, "Pitfalls of card UIs" (2018); Erik Kennedy, "7
  rules for creating gorgeous UI" (2024).
- Mobile and calls: Pete LePage, "Click to call" (web.dev).
- AI-look critiques: Frederick O'Brien, "The grayscale problem", Smashing
  Magazine (2025-10); Tanya Donska, "AI makes bad design look good enough",
  Built In (2026-11); plus the sources in
  `.agents/skills/no-ai-slop/references.md`.
- Dark mode: Apple Human Interface Guidelines, "Dark Mode"; Google Material
  "Design a dark theme" codelab.
- Prices: Preisangabenverordnung (PAngV) § 3, consumer prices including VAT.
