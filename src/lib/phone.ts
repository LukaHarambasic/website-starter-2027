import { site } from "../config/site.ts";

/** `tel:` link for the business phone number. */
export const phoneHref = `tel:${site.contact.phone.replaceAll(" ", "")}` as const;

/** Phone number for display; non-breaking spaces keep it on one line. */
export const phoneLabel = site.contact.phoneDisplay.replaceAll(" ", "\u00a0");
