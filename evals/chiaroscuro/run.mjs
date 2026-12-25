// Builds each brief with two versions of the chiaroscuro skill, measures the results and pairs them up blind.
// A version is a git ref, or "none" to build without the skill.
// Usage: node run.mjs <version> <version> [--briefs settings,signup] [--runs 2] [--reuse <run directory>] [--model opus] [--out <directory>]
import { execFileSync, spawn } from "node:child_process";
import { randomInt, randomBytes } from "node:crypto";
import { createWriteStream } from "node:fs";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { measureRun } from "./measure.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const CONCURRENCY = 5;
const TIME_LIMIT = 45 * 60_000;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    briefs: { type: "string" },
    model: { type: "string", default: "opus" },
    reuse: { type: "string" },
    runs: { type: "string", default: "1" },
    out: { type: "string", default: "/Volumes/Scratch/tmp/skills-eval" },
  },
});
if (positionals.length !== 2) throw new Error("Usage: node run.mjs <version> <version> [--briefs a,b] [--runs 2] [--reuse <run directory>] [--model opus] [--out <directory>]");

const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" }).trim();
const NO_SKILL = "none";
// The last commit that changed the skill, so unrelated commits don't look like a new version.
const versions = positionals.map((version) => (version === NO_SKILL ? NO_SKILL : git("log", "-1", "--format=%h", version, "--", "chiaroscuro")));
if (versions[0] === versions[1]) throw new Error(`Both versions are ${versions[0]}`);
const briefs = values.briefs?.split(",") ?? (await readdir(path.join(here, "briefs")));
const runDirectory = path.join(values.out, `${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`);
await mkdir(runDirectory, { recursive: true });

const freePort = () => new Promise((resolve, reject) => {
  const server = createServer().once("error", reject).listen(0, "127.0.0.1", () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});

// Leaves the parent session's own variables out, so each build is a fresh session.
const environment = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^(CLAUDECODE$|CLAUDE_)/.test(key)));

async function prepare({ id, brief, skill }) {
  const directory = path.join(runDirectory, id);
  await cp(path.join(here, "starter"), directory, { recursive: true, filter: (source) => !/\/(node_modules|dist)$/.test(source) });
  await cp(path.join(here, "briefs", brief, "src"), path.join(directory, "src"), { recursive: true });
  const config = path.join(directory, "vite.config.ts");
  await writeFile(config, (await readFile(config, "utf8")).replace("port: 5173", `port: ${await freePort()}`));
  if (skill !== NO_SKILL) {
    const skills = path.join(directory, ".claude", "skills");
    await mkdir(skills, { recursive: true });
    execFileSync("tar", ["x", "-C", skills], { input: execFileSync("git", ["-C", repo, "archive", skill, "chiaroscuro"]) });
  }
  execFileSync("pnpm", ["install", "--frozen-lockfile", "--ignore-workspace"], { cwd: directory, stdio: "ignore" });
  execFileSync("git", ["init", "-q"], { cwd: directory });
  execFileSync("git", ["add", "-A"], { cwd: directory });
  execFileSync("git", ["-c", "user.name=eval", "-c", "user.email=eval@example.com", "commit", "-qm", "Start"], { cwd: directory });
  return directory;
}

function build(directory, prompt) {
  return new Promise((resolve, reject) => {
    const child = spawn("claude", [
      "-p", prompt,
      "--model", values.model,
      "--setting-sources", "project",
      "--strict-mcp-config",
      "--permission-mode", "acceptEdits",
      "--allowedTools", "Bash", "Read", "Edit", "Write", "Glob", "Grep", "Skill",
      "--disallowedTools", "Agent", "Workflow", "Artifact", "WebFetch", "WebSearch", "AskUserQuestion",
      "--output-format", "stream-json", "--verbose",
    ], { cwd: directory, env: environment, detached: true, stdio: ["ignore", "pipe", "pipe"] });
    const log = createWriteStream(path.join(directory, "transcript.jsonl"));
    let tail = "";
    child.stdout.on("data", (chunk) => { log.write(chunk); tail = (tail + chunk).slice(-200_000); });
    child.stderr.pipe(process.stderr);
    const timer = setTimeout(() => process.kill(-child.pid, "SIGTERM"), TIME_LIMIT);
    child.once("error", reject);
    child.once("close", (code) => {
      clearTimeout(timer);
      log.end();
      const last = tail.trim().split("\n").at(-1);
      if (code !== 0 || !last?.includes('"type":"result"')) return reject(new Error(`claude exited ${code} without a result`));
      resolve(JSON.parse(last));
    });
  });
}

// A build can leave its own dev server behind. Stop processes working inside its directory, and nothing else.
function stopLeftovers(directory) {
  let listing;
  try {
    listing = execFileSync("lsof", ["-a", "-d", "cwd", "-c", "node", "-Fpn"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch (error) {
    listing = error.stdout ?? "";
  }
  let pid;
  for (const line of listing.split("\n")) {
    if (line.startsWith("p")) pid = Number(line.slice(1));
    if (line.startsWith("n") && (line.slice(1) === directory || line.slice(1).startsWith(`${directory}/`))) process.kill(pid, "SIGTERM");
  }
}

const runs = Array.from({ length: Number(values.runs) }, (_, index) => index + 1);
const builds = briefs.flatMap((brief) => runs.flatMap((run) => versions.map((skill) => ({ id: randomBytes(3).toString("hex"), brief, run, skill }))));
// Random order, so neither version always gets the quieter end of the run.
for (let i = builds.length - 1; i > 0; i -= 1) {
  const j = randomInt(i + 1);
  [builds[i], builds[j]] = [builds[j], builds[i]];
}

async function runOne(item) {
  const directory = await prepare(item);
  const { request } = JSON.parse(await readFile(path.join(here, "briefs", item.brief, "brief.json"), "utf8"));
  const started = Date.now();
  try {
    const result = await build(directory, item.skill === NO_SKILL ? request : `/chiaroscuro ${request}`);
    Object.assign(item, { listCostUsd: result.total_cost_usd, turns: result.num_turns, denials: result.permission_denials?.length ?? 0, report: result.result });
    execFileSync("pnpm", ["build"], { cwd: directory, stdio: "pipe" });
    item.ok = !result.is_error;
  } catch (error) {
    Object.assign(item, { ok: false, error: `${error.message}\n${error.stdout ?? ""}` });
  } finally {
    item.minutes = Math.round((Date.now() - started) / 6_000) / 10;
    stopLeftovers(directory);
    await rm(path.join(directory, "node_modules"), { recursive: true, force: true });
  }
  console.log(`${item.brief} ${item.id}: ${item.ok ? "built" : `FAILED ${item.error}`} in ${item.minutes} min`);
}

// Builds another run already made of the same brief, run and version are copied in rather than built again.
if (values.reuse) {
  const earlier = JSON.parse(await readFile(path.join(values.reuse, "run.json"), "utf8"));
  if (earlier.model !== values.model) throw new Error(`${values.reuse} was built with ${earlier.model}, not ${values.model}`);
  for (const item of builds) {
    const match = earlier.builds.find(({ ok, brief, run, skill }) => ok && brief === item.brief && run === item.run && skill === item.skill);
    if (!match) continue;
    Object.assign(item, match);
    await cp(path.join(values.reuse, match.id), path.join(runDirectory, match.id), { recursive: true });
  }
}

const queue = builds.filter(({ ok }) => !ok);
console.log(`${queue.length} to build, ${builds.length - queue.length} reused`);
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length > 0) await runOne(queue.shift());
}));
await writeFile(path.join(runDirectory, "run.json"), JSON.stringify({ versions, model: values.model, builds }, null, 2));

await measureRun(runDirectory);
console.log(runDirectory);
if (builds.some(({ ok }) => !ok)) process.exitCode = 1;
