// Every rule in chiaroscuro and how well the evals test it. The answers live in rules.tsv.
// Usage: node rules.mjs
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "../../chiaroscuro");

export const opening = (text) => text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "").replace(/\s+/g, " ").trim().slice(0, 90).trim();

// A rule is a list item in the skill or a reference file, or one of the five steps.
export async function rulesInSkill() {
  const references = (await readdir(path.join(skill, "references"))).sort().map((name) => path.join("references", name));
  const rules = [];
  for (const file of ["SKILL.md", ...references]) {
    let section = "";
    let code = false;
    for (const line of (await readFile(path.join(skill, file), "utf8")).split("\n")) {
      if (line.trimStart().startsWith("```")) code = !code;
      if (code) continue;
      const heading = line.match(/^#+ (.*)/);
      if (heading) section = heading[1];
      const step = file === "SKILL.md" && line.match(/^### \d\. (.*)/);
      const item = line.match(/^(?:- |\d+\. )(.*)/);
      const isPointer = item && /\]\(references\/[^)]*\)\.$/.test(item[1]);
      if (step) rules.push({ file: path.basename(file, ".md"), section: "Steps", rule: opening(step[1]) });
      else if (item && !isPointer) rules.push({ file: path.basename(file, ".md"), section, rule: opening(item[1]) });
    }
  }
  return rules;
}

export async function rulesInList() {
  const [header, ...lines] = (await readFile(path.join(here, "rules.tsv"), "utf8")).trimEnd().split("\n");
  const columns = header.split("\t");
  return lines.map((line) => Object.fromEntries(line.split("\t").map((value, index) => [columns[index], value])));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rules = await rulesInList();
  const count = (list, tested) => list.filter((rule) => rule.tested === tested).length;
  const table = (key) => Object.fromEntries(Object.entries(Object.groupBy(rules, (rule) => rule[key])).map(([name, list]) => [name, {
    rules: list.length, tested: count(list, "yes"), partly: count(list, "partly"), untested: count(list, "no"), "no brief uses it": list.filter((rule) => rule.brief === "no").length,
  }]));
  console.table(table("file"));
  console.table(table("how"));
  console.table({ all: Object.values(Object.groupBy(rules, () => "all")).map((list) => ({ rules: list.length, tested: count(list, "yes"), partly: count(list, "partly"), untested: count(list, "no"), "no brief uses it": list.filter((rule) => rule.brief === "no").length }))[0] });
}
