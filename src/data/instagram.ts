/**
 * Hand-picked Instagram posts for the InstagramGallery section. Images are
 * stored in this project (src/assets/images) and served from your own site:
 * fast, and no Instagram/Meta tracking for your visitors.
 *
 * To add a post: save the photo to src/assets/images, import it below, and
 * paste the post's link (… > Copy link in the Instagram app).
 * The `deploy-netlify` skill describes an optional automatic version.
 *
 * TODO: the demo uses placeholder images; replace them with real posts.
 */
import dusk from "../assets/images/solar-dusk.jpg";
import grid from "../assets/images/solar-grid.jpg";
import morning from "../assets/images/solar-morning.jpg";
import roof from "../assets/images/solar-roof.jpg";
import { site } from "../config/site.ts";

export const instagramPosts = [
  { image: roof, alt: "Finished 9.6 kWp system on a tiled roof in Volksdorf", url: site.social.instagram },
  { image: dusk, alt: "Solar modules at sunset after a long installation day", url: site.social.instagram },
  { image: morning, alt: "Morning light on a new system in Norderstedt", url: site.social.instagram },
  { image: grid, alt: "Close-up of modules on a bakery roof in Altona", url: site.social.instagram },
] as const;
