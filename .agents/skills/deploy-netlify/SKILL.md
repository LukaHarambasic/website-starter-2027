---
name: deploy-netlify
description: Puts the website online on Netlify and keeps it there (first deploy, domain and HTTPS, contact form emails, settings, redeploys), explained in plain words, every technical step done for the owner. Use when the owner wants to publish, go live, connect a domain, receive contact form emails, or when a deploy fails.
---

# Deploy to Netlify

Netlify hosts the finished static files worldwide, with free HTTPS. The
settings are already in `netlify.toml` (build command, output folder,
security and caching headers). The owner needs a free Netlify account; you do
the rest. Explain steps in their language without jargon ("put it online",
"your web address").

## Before the first deploy

1. `npm run verify` passes.
2. `npm run check:launch` passes, or you've told the owner exactly what is
   still open (real domain in `site.url`, legal pages approved, demo content
   gone). A first preview deploy is fine before that; going public isn't.

## Option A (recommended): GitHub + Netlify, automatic updates

Every change published to `main` goes online automatically. Day-to-day
publishing (preview, owner's yes, push to `main`) follows the
**save-and-publish** skill.

1. Put the project on GitHub (save-and-publish skill, "One-time setup").
2. Owner logs in at app.netlify.com → "Add new project" → "Import an
   existing project" → GitHub → picks the repo. Netlify reads `netlify.toml`;
   nothing to change. Click deploy.
3. Netlify gives a `*.netlify.app` address. Open it with the owner.

## Option B: deploy from this computer with the Netlify CLI

Only for a first look before GitHub is set up, or if the owner doesn't want
GitHub. Option A is better: it keeps every version and publishes
automatically.

```bash
npx netlify-cli login
npx netlify-cli deploy --build
npx netlify-cli deploy --build --prod
```

`login` opens the browser for the owner to sign in (never ask for their
password). The first `deploy` asks to create/link a project; choose "Create
& configure a new project". The plain `deploy` makes a preview link; add
`--prod` to publish. If the Netlify MCP server (`.mcp.json`) is connected,
you can use it instead of the CLI.

## Contact form emails (do this for every site with a form)

Most sites built from this template have no form: email is a mailto
button, which needs nothing set up. Add the `ContactForm` only when the
owner wants one, and only together with the steps below, tested; a form
whose messages reach nobody is worse than no form.

Netlify Forms collects submissions without any server code, filters spam
(honeypot field built in), and can email each message to the owner. Free
plan: 100 submissions per month (tell the owner; upgrade if they need more).

1. Enable form detection once: Netlify → the project → **Forms** →
   "Enable form detection", then redeploy (`git push` or CLI deploy). The
   form named `contact` then appears under Forms.
2. Email notification: **Project configuration → Notifications → Emails and
   webhooks → Form submission notifications → Add notification → Email
   notification**, form `contact`, the owner's email. With the CLI you can
   instead create it via the API:
   ```bash
   npx netlify-cli api createHookBySiteId --data '{"site_id":"<SITE_ID>","body":{"type":"email","event":"submission_created","data":{"email":"<OWNER_EMAIL>"}}}'
   ```
   (`<SITE_ID>` from `npx netlify-cli status`.) Use the owner's email only
   after they've confirmed it.
3. Test it: submit the live form once with a test message; confirm the
   thank-you page appears and the email arrives (check spam once and mark it
   as "not spam"). Then delete the test submission in the Forms tab.
4. Tell the owner: messages also stay listed in Netlify under Forms; to
   answer, reply to the sender's email address shown in the notification.

## Custom domain

1. If they own a domain: Netlify → **Domain management → Add a domain**.
   Netlify shows either nameservers (easiest: switch them at the registrar)
   or DNS records to add. Guide the owner through their registrar's screens
   step by step, or offer to do it if they share access in a screen session.
   If they have no domain yet, they can buy one directly in Netlify.
2. HTTPS is automatic once DNS works (can take up to a day; usually minutes).
3. Set `site.url` in `src/config/site.ts` to `https://<domain>` (no trailing
   slash), rebuild and redeploy. This fixes canonical links, sitemap and
   social images.
4. Then follow the "After launch" steps in the seo-geo skill.

## Optional: automatic Instagram updates

The site shows hand-picked posts from `src/data/instagram.ts` (fast and
tracking-free). If the owner wants new posts to appear automatically: it
needs an Instagram professional (business/creator) account, a Meta app with
the Instagram API and a long-lived access token stored as a Netlify
environment variable (never in the code), a build step that downloads the
latest images into the build, and a scheduled rebuild (Netlify scheduled
function calling a build hook, e.g. daily). Explain that this takes 30 to 60
minutes of setup in Meta's developer tools and the token needs renewing;
recommend the manual list unless they post very often.

## When a deploy fails

Open the deploy log (Netlify → Deploys → the failed deploy, or
`npx netlify-cli logs:deploy`). The build runs `npm run ci:netlify`; run the
same locally, fix the cause (quality-check skill), push again. Never disable
a check to get a deploy through.
