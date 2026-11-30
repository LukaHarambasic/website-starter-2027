/**
 * Hand-picked Instagram posts for the InstagramGallery section. Images are
 * stored in this project (src/assets/images) and served from your own site:
 * fast, and no Instagram/Meta tracking for your visitors.
 *
 * To add a post: save the photo to src/assets/images, import it below, and
 * paste the post's link (… > Copy link in the Instagram app).
 * The `deploy-netlify` skill describes an optional automatic version.
 */
import storey from "../assets/images/bau-aufstockung.jpg";
import opening from "../assets/images/bau-durchbruch.jpg";
import basement from "../assets/images/bau-keller.jpg";
import visit from "../assets/images/bau-ortstermin.jpg";
import { site } from "../config/site.ts";

const profile = site.social.instagram ?? "";

export const instagramPosts = [
  {
    image: visit,
    alt: "Ortstermin an einem Klinkerhaus: Mareike misst die Fassade, die Eigentümer schauen zu",
    url: profile,
  },
  { image: opening, alt: "Durchbruch zur Küche, der Stahlträger liegt, die Baustützen stehen noch", url: profile },
  {
    image: storey,
    alt: "Neues Obergeschoss aus Klinker auf einem Haus in Adendorf, das Gerüst kommt bald weg",
    url: profile,
  },
  { image: basement, alt: "Kellerabdichtung in Bardowick: Graben offen, Bitumen auf der Wand", url: profile },
] as const;
