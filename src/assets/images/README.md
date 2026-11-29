# Images

The images in this folder are **placeholders** for the demo company. Replace
them with real photos of the business: the team, the premises, real work and
real products. Real photos build far more trust than stock or AI images.

- Phone photos are fine. The brand-onboarding skill includes a short photo
  guide for the owner (`.agents/skills/brand-onboarding/photo-guide.md`).
- Waiting for photos? `node scripts/placeholder-image.ts "What it will show"
--icon=camera` makes a labelled placeholder (`placeholder-*.jpg`);
  `npm run check:launch` lists every one still in use.
- Put the original files here (JPG, PNG or WebP, at least 1600 px wide).
  The build creates small AVIF/WebP versions automatically.
- Show them with `<Media src={...} alt="...">`. Write alt text that says what
  the photo shows, as you would describe it on the phone.
- Realistic AI-generated images of people, places or events must be labeled
  as AI-generated for EU visitors (EU AI Act, from August 2026).
