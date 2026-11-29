/** App icons and favicons, generated at build time from src/assets/brand/logo-mark.svg. */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";

export const markSvg = readFileSync(join(process.cwd(), "src/assets/brand/logo-mark.svg"), "utf8");

export function markPng(size: number): Uint8Array<ArrayBuffer> {
  return new Uint8Array(new Resvg(markSvg, { fitTo: { mode: "width", value: size } }).render().asPng());
}

/** A .ico file with one embedded 32x32 PNG (supported by every browser). */
export function markIco(): Uint8Array<ArrayBuffer> {
  const png = markPng(32);
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(32, 6);
  header.writeUInt8(32, 7);
  header.writeUInt8(0, 8);
  header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return new Uint8Array(Buffer.concat([header, png]));
}
