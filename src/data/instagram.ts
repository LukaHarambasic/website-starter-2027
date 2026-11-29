/**
 * Hand-picked Instagram posts for the InstagramGallery section. Images are
 * stored in this project (src/assets/images) and served from your own site:
 * fast, and no Instagram/Meta tracking for your visitors.
 *
 * To add a post: save the photo to src/assets/images, import it below, and
 * paste the post's link (… > Copy link in the Instagram app).
 * The `deploy-netlify` skill describes an optional automatic version.
 */
import extension from "../assets/images/bau-anbau.jpg";
import garden from "../assets/images/bau-garten.jpg";
import shell from "../assets/images/bau-rohbau.jpg";
import opening from "../assets/images/bau-umbau.jpg";
import { site } from "../config/site.ts";

const profile = site.social.instagram ?? "";

export const instagramPosts = [
  { image: shell, alt: "Rohbau in Reppenstedt, Decke über dem Erdgeschoss ist gegossen", url: profile },
  { image: opening, alt: "Neuer Durchbruch mit Stahlträger in einer Küche in Lüneburg", url: profile },
  { image: extension, alt: "Anbau in Oedeme, das Mauerwerk ist fertig", url: profile },
  { image: garden, alt: "Gartenmauer mit Tor in Reppenstedt, frisch verfugt", url: profile },
] as const;
