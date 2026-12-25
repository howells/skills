import assert from "node:assert/strict";
import { test } from "node:test";
import { rulesInList, rulesInSkill } from "./rules.mjs";

test("rules.tsv lists every rule in the skill, and nothing else", async () => {
  const key = ({ file, section, rule }) => `${file} | ${section} | ${rule}`;
  const [inSkill, inList] = [(await rulesInSkill()).map(key), (await rulesInList()).map(key)];
  assert.deepEqual(inSkill.filter((rule) => !inList.includes(rule)), [], "in the skill but not in rules.tsv");
  assert.deepEqual(inList.filter((rule) => !inSkill.includes(rule)), [], "in rules.tsv but not in the skill");
});

test("rules.tsv uses only the known answers", async () => {
  for (const rule of await rulesInList()) {
    assert.match(rule.how, /^(page|source|use|judge|log)$/, rule.rule);
    assert.match(rule.tested, /^(yes|partly|no)$/, rule.rule);
    assert.match(rule.brief, /^(yes|no)$/, rule.rule);
  }
});
