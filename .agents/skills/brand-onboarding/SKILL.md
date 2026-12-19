---
name: brand-onboarding
description: Start here for a fresh copy of this website template. Interviews the owner (their language, no jargon) about business, audience, positioning, voice, the look (adjectives, inspiration, what they don't want, then three brand one-pagers to choose from), logo and one page or a few, writes BRAND.md and src/config/site.ts, then replaces the demo company with their real site. Use when BRAND.md says "Onboarding: demo", when the user says "let's start", "set up my website", "make this mine", or when brand facts are missing.
---

# Brand onboarding

Turn a fresh copy of this template into the owner's own website. The owner is
usually not technical. Follow `AGENTS.md` section 1 and 2 at all times: their
language, plain words, one topic at a time, concrete options, you decide
everything technical.

## 0. Open the conversation

Greet them briefly in their language and set expectations in 3 lines:

- "I'll ask you about your business and how it should look and sound. That
  takes about 10 to 15 minutes. I'll take care of everything technical."
- "You can answer roughly; I'll suggest wording and you can correct me."
- "If you have a logo, photos or an old website, send them along."
- "Before I build anything, I'll show you three different looks on one page
  each, and you pick the one that feels like you."

If they already gave a lot of information in their first message, don't ask
it again: summarize what you understood and only ask what's missing.

## 1. Help them describe what they want (the brief)

Many owners struggle to say what they want. Make it easy:

- Ask for an **old website, a flyer, a social profile or a competitor** they
  like or dislike. Read what they send and extract facts and tone from it.
- Offer **fill-in sentences**: "We help ___ (who) with ___ (what) in ___
  (where), and unlike others we ___."
- After each block, **play it back** in one or two sentences ("So: you're a
  family-run bakery in Leipzig known for sourdough; your customers are mostly
  neighbours and cafés. Right?"). Their corrections are the most valuable
  input.

## 2. Interview, in this order (one block per message)

Use a multiple-choice tool when available. Always offer a default.

1. **Business basics:** name, what they offer, where, since when, who's
   behind it. Website language(s) for customers.
2. **Audience:** who buys, their situation, their top 3 questions or worries,
   the words customers use.
3. **Positioning and proof:** why customers pick them over others; facts
   that prove it (years, numbers, certifications, awards, reviews, notable
   clients). Push gently for specifics: "Roughly how many customers per year?"
4. **Their story (encourage it!):** who is behind the business, how and
   why it started, what they care about, a customer moment they remember.
   Tell them warmly why it matters: people buy from people, and their story
   is the one thing no competitor can copy. Use the prompts in
   [story-prompts.md](story-prompts.md), two or three at a time, accept
   rough answers or voice-note transcripts, and turn them into text in their
   voice for the About page and the home page. Never publish the story
   without their OK.
5. **Main goal of the website:** call, book, request a quote, visit the shop,
   buy, sign up. Pick one primary action and at most one secondary.
6. **Tone of voice:** offer 3 to 4 short sample sentences written for _their_
   business, each in a different register from
   [voice-registers.md](../write-copy/voice-registers.md) (start with the ones its trade
   table suggests), and let them pick or mix. Don't name the registers; show
   the sentences. Also ask: "you"
   formal or informal (for languages with that distinction)? Any words to
   avoid?
7. **Look and feel (the vibe brief):** follow [vibe-brief.md](vibe-brief.md).
   First ask, in one message: three to five **words** for the feeling (offer
   some to pick from), the **direction** (what it is like to walk into their
   place; quieter or louder, traditional or new, warm or cool),
   **inspiration** (places, websites, brands, their own shop front, van or
   flyer) and what they **don't want** (words, colors, looks, a competitor
   they don't want to resemble). Also ask for existing brand colors (hex
   codes, "the green of our van", or a photo). Then build **three brand
   one-pagers**: each a very small design system on one page (a cover with
   the name, colour blocks and one pattern; two screenshot-like previews
   of the website's first screen, on a computer and on a phone; the feeling and voice; the
   colors as named tokens by day and night; the fonts with their styles;
   a button, a card and a band in use), very different from each other
   but all true to their answers. Show the
   three together, recommend one, and let them **choose one**. Never settle
   for "clean and modern": keep their words.
8. **Logo:** do they have one (ask for SVG, otherwise the best PNG)? If not,
   or if it is low quality, offer the logo-design skill.
9. **Photos (push for real ones):** ask what photos they already have of
   the team, premises, work and products, and ask them to send them. Be
   encouraging and concrete: their own phone photos beat stock photos, AI
   images and empty space, because visitors trust what they recognise as
   real. Send them a short, friendly shot list with phone tips, adapted to
   their business and written in their language, from
   [photo-guide.md](photo-guide.md). Offer to start with what they have and
   swap in better photos later. Never fill the site with generic stock or
   AI people (why, and the EU label for AI images: no-ai-slop skill, "Icons
   and imagery"). Until
   real photos arrive, make honest placeholders with
   `node scripts/placeholder-image.ts "Photo coming: the team on site" --icon=camera`
   (brand colors, a label saying which photo goes there) and list "photos" under
   open questions in BRAND.md; remind them once the site is otherwise
   ready. When photos arrive, pick the best, crop to the needed ratio,
   write descriptive alt text from their description, and put the
   originals in `src/assets/images`.
10. **One page or a few pages:** ask it as a choice with a recommendation:
    - **One page (recommended for most small businesses):** everything on
      one scrolling page (what you offer, about you, reviews, contact).
      Visitors find everything without clicking around, and there is less
      to keep up to date.
    - **A few pages (3 to 5):** for example Home, Services, About, Contact.
      Worth it when they have several distinct services with a lot to say
      about each, a portfolio of projects, or a menu or price list that
      needs room.

    Default to one page unless their content clearly needs more. Propose
    the sections (or pages) from design-pages and let them adjust. Imprint
    and privacy pages come on top either way; don't present them as a
    choice.

11. **How customers reach them:** address (if customers come to them),
    phone, email, opening hours, service area. Ask which way they prefer to
    be contacted (phone, email, WhatsApp, a visit) so the main button uses
    it. **Email means a mailto button** ("Write us an email" opens the
    visitor's own mail program with the address filled in), **not a contact
    form**: a form needs a service that delivers its messages to the
    owner's inbox, and most small businesses don't have one set up. Don't
    ask them about this technical point. Only if they ask for a form
    themselves, explain in one sentence that it needs form emails set up
    when the site goes online (deploy-netlify, "Contact form emails"), and
    add the `ContactForm` only once that delivery is set up and tested;
    until then the mailto button stays.
12. **Domain:** do they own a web address already? (Only needed at launch;
    see deploy-netlify skill.)

**Don't interview them about the imprint, privacy policy or other legal
pages.** They are standard and you write them (legal-documents skill) from
the facts you already have: name, address, email, phone and what the site
does. Legally required details that never came up (legal form, register
number, VAT ID, responsible person) go in as `TODO:` and into one short
list at the end ("For the imprint I still need: …"), asked once, together,
with half a sentence on why. Never an interview step, never invented.

Throughout the interview, listen for how the owner naturally talks about
their work and customers, and keep their words: the site should sound like
them on a good day (`AGENTS.md` section 0). Gently push back if they want
to exaggerate ("best in town"): specific, true facts and real customer
voices convince more and keep trust.

## 3. Write it down (you do this, silently)

1. Rewrite `BRAND.md` completely for the real business, using the same
   headings, and add a "Story" section with the owner's story in a few
   sentences. Set "Onboarding: done" and record their conversation language.
   Add a **"Vibe"** section before "Visual direction" (format in
   [vibe-brief.md](vibe-brief.md)): the identity sentence, what it is not,
   references with take and leave, principles and the two tests. Every later
   design step is measured against it. Record the owner's words
   (adjectives, inspiration, "don't want") and the chosen one-pager there,
   and the chosen sheet's palette and fonts under "Visual direction". Note
   "Pages: one page" (or the page list) and "Contact: mailto button" (or
   "contact form, emails set up and tested on <date>").
   List anything unknown under "Open questions for the owner".
   Add a **"Material on hand"** section with three lines: _real_ (facts,
   numbers, reviews, certificates the owner confirmed), _pictures_ (which
   photos exist and what they show) and _absent_ (proof we do not have: no
   reviews yet, no team photos, no prices published). Later sessions read
   "absent" as "do not fill this with something invented".
   <!-- Source: impeccable (pbakaus/impeccable, Apache-2.0) PRODUCT.md "Evidence on Hand" with stated absences (skill/reference/init.md); hallmark (nutlope/hallmark, MIT) SKILL.md Step 2 "real / pictures / absent"; taste-skill (Leonxlnx/taste-skill, MIT) fact sheet (references/copy-voice.md). -->
2. Update `src/config/site.ts`: name, tagline, description (one factual
   sentence: who, what, where), url (keep the netlify.app placeholder until
   the domain is known), locale and ogLocale, contact, opening hours, legal,
   `primaryCta` (the header button: the one main action, in the site's
   language), social (remove unused networks), `schemaType` (the most
   specific schema.org type, e.g. `Bakery`, `Dentist`, `LegalService`,
   `GeneralContractor`, `RoofingContractor`, `Plumber`, `HousePainter`,
   `HomeAndConstructionBusiness`, `ProfessionalService`), areaServed,
   foundingYear. `legal.profession` describes the demo's master
   electrician: rewrite it for a regulated trade or delete it.
   Leave legal fields the business doesn't have empty (a sole trader
   has no register number; a field that is only unknown gets a `TODO:`
   comment); type an empty value as `"" as string` so
   lint accepts it, and keep `social` empty if they use none (the footer
   then shows no social row).
   For a demo site (no real owner), use phone numbers from the official
   ranges for fiction (Germany: the Bundesnetzagentur's drama numbers; UK:
   Ofcom's drama numbers), `.example` email addresses, and keep
   `site.demoNotice` on.
   Interface texts (menu, form labels, map notice) follow `locale`
   automatically for English and German; for any other language add a
   translated block to `src/config/ui-text.ts`.
3. Hand over to the skills in this order, without asking the owner for
   technical permission:
   - **logo-design** if they need a logo (in the chosen direction), else put
     their logo mark into `src/assets/brand/logo-mark.svg` (square, simple;
     see logo-design for how to prepare a supplied logo).
   - **design-theme** to set colors and fonts from BRAND.md, starting from
     the chosen brand one-pager (its colors carry the same names as
     `theme.ts`, plus its fonts and radius); install the chosen font pair
     properly.
   - **design-sections** to design this site's own sections (the demo's
     are deleted, never reused).
   - **design-pages** to replace every demo page (one page unless they chose
     a few), with **write-copy** for every word. Contact is a mailto button
     with phone and address, no `ContactForm` unless form emails are set up
     (step 2.11). Leave the thank-you page registered (it is hidden from
     search and the shared form points to it), so a form can be added later.
   - **legal-documents** for imprint and privacy policy, without asking the
     owner anything new; collect missing details as described in step 2.
   - **design-critique**: one review of the finished site with fresh eyes,
     and the fixes it leads to.
   - **quality-check**, then show them the result.
4. Remove the demo: delete pages they don't need (and their `pages.ts`
   entries), delete every demo section in `src/components/sections` once
   the new ones are built (all of them, even ones that look close enough),
   replace or delete the demo images in `src/assets/images`, and run `npm
run check:launch`: it lists every file that still mentions the demo,
   every section still marked `@demo-section`, every demo image and every
   open `TODO:`. The tests and Lighthouse
   find pages and components on their own, so they need no edits.

## 4. Show and iterate

Start `npm run dev`, tell them where to look, and ask for feedback on **one
thing at a time** (first the home page top section, then the rest). Translate
vague feedback into concrete changes ("more modern" → ask: "less rounded,
more contrast, bigger headings: which of these?"). Keep BRAND.md updated with
every decision.

**The first time you show the preview, introduce the Pick button** (in their
language, short, with one example). It is the easiest way for them to give
precise feedback for the rest of the project. Say something like:

> At the bottom of the preview there's a **Pick** button. When you want to
> change something: click Pick, then click the thing you mean (a heading, a
> photo, a button). That copies its exact place in the website. Paste it here
> and write what should change, for example: _[paste] "Make this headline
> shorter"_ or _[paste] "Use the photo of the workshop here instead."_
>
> It's usually better than a screenshot: a screenshot shows me how it looks,
> but I still have to guess which of the website's files it comes from. A
> pick tells me exactly where it is written, so I change the right thing on
> the first try, even when the same text appears in several places. For "the
> overall look feels off" a screenshot is still fine.

Mention the shortcuts only if they ask (Alt+P starts picking, the arrow keys
↑ ↓ pick the bigger or smaller part around it, Esc stops). If copying doesn't
work in their browser, the pick is still saved: they can just say "look at my
picks".

When they're happy: run `npm run verify`, then offer to put the site online
(deploy-netlify skill).
