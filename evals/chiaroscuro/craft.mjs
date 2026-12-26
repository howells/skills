// Checks finished builds against the rules that aren't about wording: colour, type, layout, components, forms, interaction, motion and Tailwind.
// Usage: node craft.mjs <run directory>
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { preview } from "vite";
import { checkPage } from "./craft-page.mjs";
import { checkBuildSource } from "./craft-source.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const AT_ONCE = 4;
if (!process.argv[2]) throw new Error("Usage: node craft.mjs <run directory>");
const runDirectory = path.resolve(process.argv[2]);
const { builds } = JSON.parse(await readFile(path.join(runDirectory, "run.json"), "utf8"));
const queue = builds.filter(({ ok }) => ok);
const results = [];
const browser = await chromium.launch();
try {
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    for (let build = queue.shift(); build; build = queue.shift()) {
      const directory = path.join(runDirectory, build.id);
      const brief = JSON.parse(await readFile(path.join(here, "briefs", build.brief, "brief.json"), "utf8"));
      const server = await preview({ root: directory, configFile: false, logLevel: "error", preview: { port: 0, host: "127.0.0.1" } });
      try {
        const faults = { ...(await checkBuildSource(directory)), ...(await checkPage(browser, server.resolvedUrls.local[0], brief)) };
        // Names in the brief's data aren't the build's to punctuate.
        const data = await readFile(path.join(directory, "src/data.ts"), "utf8").catch((error) => { if (error.code === "ENOENT") return ""; throw error; });
        const quotes = "type: straight quotes or three dots";
        faults[quotes] = faults[quotes]?.filter((text) => !data.includes(text));
        if (!faults[quotes]?.length) delete faults[quotes];
        await writeFile(path.join(directory, "craft.json"), JSON.stringify(faults, null, 2));
        results.push({ id: build.id, brief: build.brief, run: build.run, skill: build.skill, faults });
      } finally {
        await server.close();
      }
    }
  }));
} finally {
  await browser.close();
}

// A check counts once per build, however many times the fault appears in it.
const skills = [...new Set(results.map(({ skill }) => skill))].sort();
const checks = [...new Set(results.flatMap(({ faults }) => Object.keys(faults)))].sort();
const table = checks.map((check) => ({ check, ...Object.fromEntries(skills.map((skill) => [skill, results.filter((build) => build.skill === skill && build.faults[check]).length])) }));
await writeFile(path.join(runDirectory, "craft-summary.json"), JSON.stringify({ builds: Object.fromEntries(skills.map((skill) => [skill, results.filter((build) => build.skill === skill).length])), table }, null, 2));
console.table(table);
