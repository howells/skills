// Builds each brief with one or two versions of the chiaroscuro skill and measures the results. Two versions are paired up blind.
// A version is a git ref, or "none" to build without the skill.
// --add puts a sentence after every request.
// Usage: node run.mjs <version> [<version>] [--briefs settings,signup] [--add "Stop at the three openings."] [--runs 2] [--reuse <run directory>] [--model opus] [--out <directory>]
import { randomInt, randomBytes } from "node:crypto";
import { cp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { measureRun } from "./measure.mjs";
import { ask, buildApp, inParallel, newRunDirectory, NO_SKILL, prepare, resolveVersion, stopLeftovers } from "./session.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const CONCURRENCY = 3;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    add: { type: "string" },
    briefs: { type: "string" },
    model: { type: "string", default: "opus" },
    reuse: { type: "string" },
    runs: { type: "string", default: "1" },
    out: { type: "string", default: "/Volumes/Scratch/tmp/skills-eval" },
  },
});
if (positionals.length !== 1 && positionals.length !== 2) throw new Error("Usage: node run.mjs <version> [<version>] [--briefs a,b] [--add <sentence>] [--runs 2] [--reuse <run directory>] [--model opus] [--out <directory>]");

const versions = positionals.map(resolveVersion);
if (versions[0] === versions[1]) throw new Error(`Both versions are ${versions[0]}`);
const briefs = values.briefs?.split(",") ?? (await readdir(path.join(here, "briefs")));
const runDirectory = await newRunDirectory(values.out);

const runs = Array.from({ length: Number(values.runs) }, (_, index) => index + 1);
const builds = briefs.flatMap((brief) => runs.flatMap((run) => versions.map((skill) => ({ id: randomBytes(3).toString("hex"), brief, run, skill }))));
// Random order, so neither version always gets the quieter end of the run.
for (let i = builds.length - 1; i > 0; i -= 1) {
  const j = randomInt(i + 1);
  [builds[i], builds[j]] = [builds[j], builds[i]];
}

async function runOne(item) {
  const directory = path.join(runDirectory, item.id);
  const { request, newProduct } = JSON.parse(await readFile(path.join(here, "briefs", item.brief, "brief.json"), "utf8"));
  await prepare(directory, path.join(here, "briefs", item.brief, "src"), item.skill, { newProduct });
  const started = Date.now();
  try {
    const result = await ask(directory, [item.skill === NO_SKILL ? request : `/chiaroscuro ${request}`, values.add].filter(Boolean).join(" "), values.model);
    Object.assign(item, { listCostUsd: result.total_cost_usd, turns: result.num_turns, denials: result.permission_denials?.length ?? 0, report: result.result });
    await buildApp(directory);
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
await inParallel(CONCURRENCY, queue, runOne);
await writeFile(path.join(runDirectory, "run.json"), JSON.stringify({ versions, model: values.model, builds }, null, 2));

await measureRun(runDirectory);
console.log(runDirectory);
if (builds.some(({ ok }) => !ok)) process.exitCode = 1;
