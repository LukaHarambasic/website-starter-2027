/**
 * Small typographic fixes applied to copy at build time, so the text in the
 * page files can stay plain (see the typesetting skill):
 * - non-breaking space between a number and its unit ("30 kWp", "8 weeks")
 *   and inside ratings ("4.9 / 5"), so they never break across two lines
 * - typographic apostrophe ("don’t" instead of "don't")
 * - a real ellipsis character instead of three dots
 */
const units = [
  // energy, length, area, volume, weight, temperature
  "kWp|kWh|kW|MWh|km|m²|m³|qm|cm|mm|m|kg|t|°C|%",
  // money
  "€|EUR|Euro",
  // time (English and German)
  "miles?|years?|months?|weeks?|days?|hours?|minutes?|h|Jahren?|Monaten?|Wochen|Tagen?|Stunden|Std\\.|Minuten",
].join("|");
const unitPattern = new RegExp(`(\\d) (${units})(?=[^\\p{L}\\p{N}]|$)`, "gu");

export function tidy(text: string): string {
  return text
    .replace(unitPattern, "$1 $2")
    .replace(/(\d) \/ (\d)/g, "$1 / $2")
    .replace(/(\p{L})'(\p{L})/gu, "$1’$2")
    .replace(/\.\.\./g, "…");
}
