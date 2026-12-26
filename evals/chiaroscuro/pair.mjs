// Puts the two versions of each brief side by side in random order. key.json says which is which.
import { randomInt } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { views } from "./viewports.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

const image = async (runDirectory, id, name) => `data:image/png;base64,${(await readFile(path.join(runDirectory, id, `${name}.png`))).toString("base64")}`;

// Each version gets side A half the time, in random order, so a habit of picking one side can't favour a version.
function dealSides(names, [one, two]) {
  const sides = names.map((_, index) => (index % 2 ? { A: one, B: two } : { A: two, B: one }));
  for (let i = sides.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [sides[i], sides[j]] = [sides[j], sides[i]];
  }
  return Object.fromEntries(names.map((name, index) => [name, sides[index]]));
}

export async function pairRun(runDirectory, run) {
  const pairs = Object.entries(Object.groupBy(run.builds.filter(({ ok }) => ok), ({ brief, run: number }) => `${brief}-${number}`)).filter(([, pair]) => pair.length === 2);
  // Measuring again keeps the sides it had, so earlier picks still count.
  const keyFile = path.join(runDirectory, "key.json");
  const key = existsSync(keyFile) ? JSON.parse(await readFile(keyFile, "utf8")) : dealSides(pairs.map(([name]) => name), run.versions);
  const browser = await chromium.launch();
  try {
    for (const [name, pair] of pairs) {
      pair.sort((a) => (a.skill === key[name].A ? -1 : 1));
      const brief = JSON.parse(await readFile(path.join(here, "briefs", pair[0].brief, "brief.json"), "utf8"));
      for (const { name: size, viewport: { width } } of views(brief)) {
        const [a, b] = await Promise.all(pair.map(({ id }) => image(runDirectory, id, size)));
        const page = await browser.newPage({ viewport: { width: width * 2 + 120, height: 900 } });
        await page.setContent(`<style>body{margin:0;padding:40px;background:#777;display:flex;gap:40px;align-items:flex-start;font:600 32px system-ui;color:#fff}figure{margin:0}figcaption{margin-bottom:16px}img{display:block;width:${width}px}</style>
          <figure><figcaption>A</figcaption><img src="${a}"></figure><figure><figcaption>B</figcaption><img src="${b}"></figure>`);
        await page.screenshot({ path: path.join(runDirectory, `${name}-${size}.png`), fullPage: true });
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  await writeFile(keyFile, JSON.stringify(key, null, 2));
}
