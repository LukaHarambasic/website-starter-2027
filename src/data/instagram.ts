/**
 * Hand-picked Instagram posts for the InstagramGallery section. Images are
 * stored in this project (src/assets/images) and served from your own site:
 * fast, and no Instagram/Meta tracking for your visitors.
 *
 * To add a post: save the photo to src/assets/images, import it below, and
 * paste the post's link (… > Copy link in the Instagram app).
 * The `deploy-netlify` skill describes an optional automatic version.
 */
import smallBusiness from "../assets/images/solar-small-business.jpg";
import team from "../assets/images/solar-team.jpg";
import visit from "../assets/images/solar-visit.jpg";
import consultation from "../assets/images/solar-consultation.jpg";
import { site } from "../config/site.ts";

const profile = site.social.instagram ?? "";

export const instagramPosts = [
  { image: team, alt: "Four of our team passing a module up the scaffolding to the roof", url: profile },
  { image: smallBusiness, alt: "Mounting modules on the flat roof of a bakery in Altona at dusk", url: profile },
  {
    image: visit,
    alt: "On-site visit: checking the roof edge from a ladder while the owner points out the shade",
    url: profile,
  },
  {
    image: consultation,
    alt: "Planning a system on the phone in our office, with the Hamburg map on the wall",
    url: profile,
  },
] as const;
