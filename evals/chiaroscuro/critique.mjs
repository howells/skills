// Asks for a critique of screens with faults planted in them, with two versions of the chiaroscuro skill, and saves the replies.
// Usage: node critique.mjs <version> <version> [--runs 2] [--model opus] [--out <directory>]
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { ask, inParallel, newRunDirectory, NO_SKILL, prepare, resolveVersion, stopLeftovers } from "./session.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const CONCURRENCY = 3;
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { runs: { type: "string", default: "1" }, model: { type: "string", default: "opus" }, out: { type: "string", default: "/Volumes/Scratch/tmp/skills-eval" } },
});
if (positionals.length !== 2) throw new Error("Usage: node critique.mjs <version> <version> [--runs 2] [--model opus] [--out <directory>]");
const versions = positionals.map(resolveVersion);
if (versions[0] === versions[1]) throw new Error(`Both versions are ${versions[0]}`);

const runDirectory = await newRunDirectory(path.join(values.out, "critiques"));
const screens = await readdir(path.join(here, "critiques"));
const runs = Array.from({ length: Number(values.runs) }, (_, index) => index + 1);
const items = screens.flatMap((screen) => runs.flatMap((run) => versions.map((skill) => ({ id: randomBytes(3).toString("hex"), screen, run, skill })))).sort((a, b) => a.id.localeCompare(b.id));
await mkdir(path.join(runDirectory, "replies"));

await inParallel(CONCURRENCY, items, async (item) => {
  const directory = path.join(runDirectory, item.id);
  const { request } = JSON.parse(await readFile(path.join(here, "critiques", item.screen, "critique.json"), "utf8"));
  await prepare(directory, path.join(here, "critiques", item.screen, "src"), item.skill);
  try {
    const result = await ask(directory, item.skill === NO_SKILL ? request : `/chiaroscuro ${request}`, values.model);
    item.changed = execFileSync("git", ["-C", directory, "status", "--short", "src"], { encoding: "utf8" }).trim();
    Object.assign(item, { ok: !result.is_error, listCostUsd: result.total_cost_usd, minutes: Math.round(result.duration_ms / 6_000) / 10 });
    // Named by screen and id only, so the replies can be marked without knowing which version wrote them.
    await writeFile(path.join(runDirectory, "replies", `${item.screen}-${item.id}.md`), result.result);
  } catch (error) {
    Object.assign(item, { ok: false, error: error.message });
  } finally {
    stopLeftovers(directory);
    await rm(path.join(directory, "node_modules"), { recursive: true, force: true });
  }
  console.log(`${item.screen} ${item.id}: ${item.ok ? "done" : `FAILED ${item.error}`}`);
});
await writeFile(path.join(runDirectory, "run.json"), JSON.stringify({ versions, model: values.model, items }, null, 2));
console.log(runDirectory);
if (items.some(({ ok }) => !ok)) process.exitCode = 1;
