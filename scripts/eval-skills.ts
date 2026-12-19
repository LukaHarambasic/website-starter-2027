/**
 * Evals for the agent setup (AGENTS.md + skills), run with a real coding
 * agent (Claude Code's headless mode, `claude -p`) in a throwaway copy of
 * this project. Results go to evals/results/ (git-ignored).
 *
 *   node scripts/eval-skills.ts triggers [--only=3,5] [--concurrency=4]
 *     Owner-style requests from evals/triggers.json; checks that the agent
 *     loads the right skill in its first turns. Cheap: at most 6 turns a case.
 *
 *   node scripts/eval-skills.ts build <scenario> [--max-turns=400]
 *     A whole site from a finished owner brief (evals/scenarios/<name>.md),
 *     then grades the result with the project's own checks plus structural
 *     signals (demo sections left, the rut, BRAND.md sections). Expensive:
 *     one full agent run.
 *
 *   node scripts/eval-skills.ts grade <workdir>
 *     Re-grades a finished build copy (the path a build run prints).
 *
 * Common flags: --model=<id>. Needs the `claude` CLI signed in.
 */
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync,
  createWriteStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const flag = (name: string): string | undefined =>
  args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const positional = args.filter((arg) => !arg.startsWith("--"));
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);

interface AgentRun {
  skills: string[];
  turns: number;
  costUsd: number;
  error: boolean;
  finalText: string;
}

/** A copy of the working tree (tracked and new files, not ignored ones) with node_modules linked. */
function makeCopy(label: string): string {
  const dir = mkdtempSync(join(tmpdir(), `brandkit-eval-${label}-`));
  const list = spawnSync("git", ["ls-files", "-co", "--exclude-standard", "-z"], { cwd: root, encoding: "utf8" });
  for (const file of list.stdout.split("\0").filter(Boolean)) {
    if (!existsSync(join(root, file))) continue;
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    cpSync(join(root, file), join(dir, file));
  }
  symlinkSync(join(root, "node_modules"), join(dir, "node_modules"), "dir");
  const git = (...gitArgs: string[]) => spawnSync("git", gitArgs, { cwd: dir, stdio: "ignore" });
  git("init", "-q", "-b", "main");
  // .gitignore's "node_modules/" doesn't match a symlink; keep the link out of the copy's history.
  writeFileSync(join(dir, ".git/info/exclude"), "node_modules\n");
  git("add", "-A");
  git("-c", "user.name=eval", "-c", "user.email=eval@example.invalid", "commit", "-qm", "Template");
  return dir;
}

/** Runs `claude -p` in `cwd`, streams the transcript to `logFile`, and reads which skills it loaded. */
function runAgent(
  cwd: string,
  prompt: string,
  logFile: string,
  maxTurns: number,
  allowAll: boolean,
): Promise<AgentRun> {
  const cliArgs = [
    "-p",
    prompt,
    "--output-format",
    "stream-json",
    "--verbose",
    "--max-turns",
    String(maxTurns),
    "--strict-mcp-config",
    // Only this project's settings and skills, not the user's own plugins or hooks.
    "--setting-sources",
    "project",
  ];
  if (allowAll) cliArgs.push("--allowedTools", "Bash Edit Write Read Glob Grep Skill");
  else cliArgs.push("--disallowedTools", "Edit Write NotebookEdit");
  const model = flag("model");
  if (model) cliArgs.push("--model", model);

  return new Promise((done) => {
    const child = spawn("claude", cliArgs, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    const log = createWriteStream(logFile);
    const run: AgentRun = { skills: [], turns: 0, costUsd: 0, error: false, finalText: "" };
    let buffer = "";
    const seen = (skill: string) => {
      if (!run.skills.includes(skill)) run.skills.push(skill);
    };
    child.stdout.on("data", (chunk: Buffer) => {
      log.write(chunk);
      buffer += chunk.toString();
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        let event: {
          type?: string;
          message?: { content?: { type: string; name?: string; input?: Record<string, unknown> }[] };
          num_turns?: number;
          total_cost_usd?: number;
          is_error?: boolean;
          result?: string;
        };
        try {
          event = JSON.parse(line) as typeof event;
        } catch {
          continue;
        }
        if (event.type === "assistant") {
          for (const part of event.message?.content ?? []) {
            if (part.type !== "tool_use") continue;
            const input = part.input ?? {};
            if (part.name === "Skill" && typeof input.skill === "string") seen(input.skill);
            const text = JSON.stringify(input);
            for (const match of text.matchAll(/skills\/([a-z0-9-]+)\/SKILL\.md/g)) if (match[1]) seen(match[1]);
          }
        }
        if (event.type === "result") {
          run.turns = event.num_turns ?? 0;
          run.costUsd = event.total_cost_usd ?? 0;
          run.error = Boolean(event.is_error);
          run.finalText = event.result ?? "";
        }
      }
    });
    child.stderr.on("data", (chunk: Buffer) => log.write(chunk));
    child.on("close", () => {
      log.end();
      done(run);
    });
  });
}

async function pool<T, R>(items: T[], limit: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const index = next++;
        const item = items[index] as T;
        results[index] = await work(item);
      }
    }),
  );
  return results;
}

interface TriggerCase {
  prompt: string;
  expect: string[];
  alsoExpect?: string[];
  state?: "fresh" | "onboarded";
}

async function triggers(): Promise<void> {
  const { cases } = JSON.parse(readFileSync(join(root, "evals/triggers.json"), "utf8")) as { cases: TriggerCase[] };
  const only = flag("only")
    ?.split(",")
    .map((n) => Number(n));
  const picked = cases.map((c, i) => ({ ...c, n: i + 1 })).filter((c) => !only || only.includes(c.n));
  const out = join(root, "evals/results", `${stamp}-triggers`);
  mkdirSync(out, { recursive: true });

  const results = await pool(picked, Number(flag("concurrency") ?? 4), async (c) => {
    const copy = makeCopy(`t${String(c.n)}`);
    if (c.state === "onboarded") {
      const brandFile = join(copy, "BRAND.md");
      writeFileSync(brandFile, readFileSync(brandFile, "utf8").replace(/Onboarding: demo[^\n]*/, "Onboarding: done"));
      spawnSync(
        "git",
        ["-c", "user.name=eval", "-c", "user.email=eval@example.invalid", "commit", "-qam", "Onboarded"],
        {
          cwd: copy,
        },
      );
    }
    const run = await runAgent(copy, c.prompt, join(out, `case-${String(c.n)}.jsonl`), 6, false);
    const pass = c.expect.some((skill) => run.skills.includes(skill));
    const also = (c.alsoExpect ?? []).filter((skill) => !run.skills.includes(skill));
    console.log(`${pass ? "✓" : "✗"} ${String(c.n).padStart(2)} ${c.prompt.slice(0, 60)}`);
    console.log(
      `     loaded: ${run.skills.join(", ") || "(none)"}${also.length ? `  · missing also: ${also.join(", ")}` : ""}`,
    );
    return { ...c, pass, missingAlso: also, loaded: run.skills, costUsd: run.costUsd };
  });

  const passed = results.filter((r) => r.pass).length;
  const cost = results.reduce((sum, r) => sum + r.costUsd, 0);
  writeFileSync(join(out, "summary.json"), JSON.stringify({ passed, total: results.length, cost, results }, null, 2));
  console.log(`\n${String(passed)}/${String(results.length)} routed to an expected skill. Cost $${cost.toFixed(2)}.`);
  console.log(`Transcripts: ${out}`);
}

function sh(cwd: string, command: string): { ok: boolean; output: string } {
  const result = spawnSync("bash", ["-lc", command], { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return { ok: result.status === 0, output: `${result.stdout}${result.stderr}`.slice(-4000) };
}

/** Grades a finished site copy with the project's checks and a few structural signals. */
function grade(dir: string): Record<string, unknown> {
  const checks: Record<string, { ok: boolean; output: string }> = {};
  for (const command of ["check", "build", "check:dist", "check:slop", "check:html", "check:launch"]) {
    checks[command] = sh(dir, `npm run --silent ${command}`);
    console.log(`  ${checks[command].ok ? "✓" : "✗"} npm run ${command}`);
  }
  const sectionsDir = join(dir, "src/components/sections");
  const sections = existsSync(sectionsDir) ? readdirSync(sectionsDir).filter((f) => f.endsWith(".astro")) : [];
  const demoSections = sections.filter((f) => readFileSync(join(sectionsDir, f), "utf8").includes("@demo-section"));
  const rutNames = /^(Hero|FeatureGrid|Features|Stats|Steps|Testimonials|CtaBand|Cta|Split)\.astro$/;
  const brand = existsSync(join(dir, "BRAND.md")) ? readFileSync(join(dir, "BRAND.md"), "utf8") : "";
  const brandSections = ["Vibe", "Material on hand", "Layout", "Visual direction", "Story"].filter(
    (heading) => !new RegExp(`^##+ .*${heading}`, "im").test(brand),
  );
  const slopWarnings = (checks["check:slop"]?.output.match(/^⚠/gm) ?? []).length;
  const theme = readFileSync(join(dir, "src/config/theme.ts"), "utf8");
  return {
    checks: Object.fromEntries(Object.entries(checks).map(([k, v]) => [k, v.ok])),
    failures: Object.fromEntries(Object.entries(checks).filter(([, v]) => !v.ok)),
    sections,
    demoSectionsLeft: demoSections,
    genericSectionNames: sections.filter((f) => rutNames.test(f)),
    brandSectionsMissing: brandSections,
    stillOnboardingDemo: /Onboarding:\s*demo/i.test(brand),
    keptTemplateFont: /Archivo|Atkinson/.test(theme),
    slopWarnings,
  };
}

async function build(): Promise<void> {
  const name = positional[1];
  const file = name ? join(root, "evals/scenarios", `${name}.md`) : "";
  if (!name || !existsSync(file)) {
    console.error(`Usage: node scripts/eval-skills.ts build <${readdirSync(join(root, "evals/scenarios")).join("|")}>`);
    process.exit(1);
  }
  const brief = readFileSync(file, "utf8").replace(/^---[\s\S]*?---\s*/, "");
  const out = join(root, "evals/results", `${stamp}-${name}`);
  mkdirSync(out, { recursive: true });
  const copy = makeCopy(name);
  console.log(`Building ${name} in ${copy}`);
  const run = await runAgent(copy, brief, join(out, "transcript.jsonl"), Number(flag("max-turns") ?? 400), true);
  console.log(
    `Agent finished: ${String(run.turns)} turns, $${run.costUsd.toFixed(2)}. Skills: ${run.skills.join(", ")}`,
  );
  const result = { scenario: name, workdir: copy, agent: run, grade: grade(copy) };
  writeFileSync(join(out, "result.json"), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result.grade, null, 2));
  console.log(`\nResult: ${join(out, "result.json")}\nSite copy (npm run dev there to look): ${copy}`);
}

const mode = positional[0];
if (mode === "triggers") await triggers();
else if (mode === "build") await build();
else if (mode === "grade" && positional[1]) console.log(JSON.stringify(grade(resolve(positional[1])), null, 2));
else {
  console.error("Usage: node scripts/eval-skills.ts triggers | build <scenario> | grade <workdir>");
  process.exit(1);
}
