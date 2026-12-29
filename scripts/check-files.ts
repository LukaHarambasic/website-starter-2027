/**
 * Two mistakes no other check sees, because they switch checks off or hide from
 * the reader: a command whose failure is swallowed (`|| true`), and invisible
 * characters, which can hide instructions from people that agents still read.
 * Run: npm run check:files
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

/** Zero-width characters, text direction overrides and Unicode tags. Emoji joiners and soft hyphens are fine. */
const invisible = /[\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]|[\u{e0000}-\u{e007f}]/u;
/** Files that hold commands. */
const commandFile = /^(package\.json|netlify\.toml|\.github\/workflows\/.+\.ya?ml)$/;
const swallowed = /\|\|\s*(true|:|exit 0|echo)(?![\w-])|;\s*(true|exit 0)(?![\w-])|continue-on-error:\s*true/;

const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
  encoding: "utf8",
})
  .split("\0")
  .filter((file) => file !== "" && existsSync(file));

const errors: string[] = [];
let read = 0;
for (const file of files) {
  const text = readFileSync(file, "utf8");
  if (text.includes("\0")) continue; // An image or another binary file.
  read += 1;
  text.split("\n").forEach((line, index) => {
    const place = `${file}:${String(index + 1)}`;
    const found = invisible.exec(line)?.[0].codePointAt(0);
    if (found !== undefined) {
      errors.push(
        `${place} has an invisible character (U+${found.toString(16).toUpperCase().padStart(4, "0")}). Delete it.`,
      );
    }
    if (commandFile.test(file) && swallowed.test(line)) {
      errors.push(`${place} hides a failing command: ${line.trim()}. Let it fail, then fix the cause.`);
    }
  });
}
if (read === 0) errors.push("No files were read, so nothing was checked.");

if (errors.length > 0) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${String(read)} files have no invisible characters and no swallowed failures.`);
