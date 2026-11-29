/**
 * Agent skills live in .agents/skills (read by Codex and other agents). Claude
 * Code reads .claude/skills, so this copies them there. With --check it only
 * reports whether the copies are in sync. Edit skills in .agents/skills only.
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const source = ".agents/skills";
const target = ".claude/skills";

function files(root: string, dir = root): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? files(root, path) : [relative(root, path)];
    })
    .sort();
}

if (process.argv.includes("--check")) {
  const a = files(source);
  const b = files(target);
  const same =
    a.length === b.length &&
    a.every(
      (file, index) =>
        file === b[index] && readFileSync(join(source, file), "utf8") === readFileSync(join(target, file), "utf8"),
    );
  if (!same) {
    console.error("✗ .claude/skills is out of sync with .agents/skills. Run `npm run skills:sync`.");
    process.exit(1);
  }
  console.log(`✓ ${String(a.length)} skill files in sync.`);
} else {
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
  console.log("✓ Copied .agents/skills to .claude/skills.");
}
