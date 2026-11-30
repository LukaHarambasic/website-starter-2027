import { site } from "../config/site.ts";

/** Countries that write the postcode after the town ("Beeston, Nottingham NG9 2AA"). */
const postcodeLast = new Set(["GB", "IE", "US", "CA", "AU", "NZ"]);

const { street, postalCode, city, country } = site.contact.address;

/** The town line of the address, in the order the country's post expects. */
export const townLine: string = postcodeLast.has(country) ? `${city} ${postalCode}` : `${postalCode} ${city}`;

/** The full address on one line, e.g. for llms.txt or a map search. */
export const addressOneLine = `${street}, ${townLine}`;
