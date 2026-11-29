---
name: seo-geo
description: Makes the site easy to find and to quote in Google, Bing and AI assistants (ChatGPT, Claude, Perplexity, Google AI Overviews): page titles and descriptions, structured data, sitemap, robots, social images, local SEO and Google Business Profile, and content that answer engines can cite. Use when the owner asks about Google, ranking, being found, AI search, ChatGPT recommendations, or when adding or rewriting pages.
---

# SEO and GEO (generative engine optimization)

Most of the technical SEO is built in and checked automatically. Your job is
mainly **content and consistency**. Google's May 2026 guidance is clear: AI
Overviews and AI Mode use normal search ranking. What works is original,
first-hand, clearly structured content on fast, crawlable pages. Bing's 2026
guidelines add: state facts directly, use consistent entity names, one topic
per URL, key information near the top. "Writing for AI" tricks count as spam.

## Built in (don't rebuild it)

| What                                                                     | Where                                                     |
| ------------------------------------------------------------------------ | --------------------------------------------------------- |
| Title, description, canonical, Open Graph, robots meta                   | `src/components/seo/Seo.astro` from `src/config/pages.ts` |
| JSON-LD: Organization/LocalBusiness, WebSite, WebPage, FAQPage, Service  | `src/lib/schema.ts`, passed per page via `schema`         |
| Social share image per page (1200×630)                                   | `src/pages/og/[slug].png.ts`                              |
| `sitemap-index.xml`, `robots.txt`                                        | `@astrojs/sitemap`, `src/pages/robots.txt.ts`             |
| `llms.txt` (summary for AI tools; harmless, not a Google ranking factor) | `src/pages/llms.txt.ts`                                   |
| Fast, static, accessible HTML (Lighthouse 100)                           | the whole template                                        |

`npm run check:pages` checks title/description lengths; `npm run check:dist`
checks one h1, meta tags, canonical and broken links on every page.

## Content checklist (per page)

- Title: what the page is about, in the customer's words, with the place for
  local businesses ("Electrician in Hamburg-Altona" beats "Services").
- Description: one factual sentence with offer + place + a reason to click.
- One h1 that matches the title's intent; descriptive h2s.
- First paragraph: the key facts. On home and About: what the business is,
  what it does, for whom, where, since when.
- Real, specific, first-hand content: prices or ranges, process, timeframes,
  area served, team, credentials, examples. This is what gets cited.
- FAQ with the questions customers really ask (pass the items to
  `faqPage()` in the page's `schema`; FAQ rich results no longer show in
  Google since May 2026, but the Q&A helps visitors and AI answers).
- Images with descriptive alt text and meaningful file names.
- Internal links with descriptive text ("see our battery prices", not
  "here").

## Local SEO (most small businesses)

1. Name, address, phone identical everywhere: website (from `site.ts`),
   Google Business Profile, Apple Business Connect, Bing Places, social
   profiles, directories.
2. Help the owner set up or claim their **Google Business Profile**
   (business.google.com): categories, hours, photos (their phone photos!),
   website link, and ask happy customers for reviews regularly. Recent
   reviews matter most. Put the profile link into `site.maps.url`.
3. `schemaType` in `site.ts` set to the most specific schema.org type;
   `areaServed` lists real towns/districts.

## After launch

- Set `site.url` to the real domain (deploy-netlify skill), rebuild.
- Submit `https://<domain>/sitemap-index.xml` in Google Search Console and
  Bing Webmaster Tools (the owner creates the accounts; you guide them step by
  step, in their language).
- Check structured data with https://validator.schema.org and Google's Rich
  Results Test.

## AI crawlers

`robots.txt` allows all crawlers by default, so AI assistants can read and
recommend the business. If the owner doesn't want their content used for AI
training, add blocks for training-only bots (e.g. `GPTBot`,
`Google-Extended`, `CCBot`) while keeping search bots allowed; explain the
trade-off in one sentence.

## Don't

Keyword stuffing, hidden text, dozens of near-identical location pages,
AI-generated filler pages, fake reviews in markup, buying links. Explain to
the owner that these hurt more than they help.
