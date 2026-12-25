// Puts the two versions of each brief side by side in random order. key.json says which is which.
import { randomInt } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { DESKTOP, PHONE } from "./viewports.mjs";

const image = async (runDirectory, id, name) => `data:image/png;base64,${(await readFile(path.join(runDirectory, id, `${name}.png`))).toString("base64")}`;

export async function pairRun(runDirectory, run) {
  // Measuring again keeps the sides it had, so earlier picks still count.
  const keyFile = path.join(runDirectory, "key.json");
  const key = existsSync(keyFile) ? JSON.parse(await readFile(keyFile, "utf8")) : {};
  const browser = await chromium.launch();
  try {
    for (const brief of new Set(run.builds.map((build) => build.brief))) {
      const pair = run.builds.filter((build) => build.brief === brief && build.ok);
      if (pair.length !== 2) continue;
      key[brief] ??= randomInt(2) ? { A: "old", B: "new" } : { A: "new", B: "old" };
      pair.sort((a) => (a.skill === key[brief].A ? -1 : 1));
      for (const [name, { width }] of Object.entries({ desktop: DESKTOP, phone: PHONE })) {
        const [a, b] = await Promise.all(pair.map(({ id }) => image(runDirectory, id, name)));
        const page = await browser.newPage({ viewport: { width: width * 2 + 120, height: 900 } });
        await page.setContent(`<style>body{margin:0;padding:40px;background:#777;display:flex;gap:40px;align-items:flex-start;font:600 32px system-ui;color:#fff}figure{margin:0}figcaption{margin-bottom:16px}img{display:block;width:${width}px}</style>
          <figure><figcaption>A</figcaption><img src="${a}"></figure><figure><figcaption>B</figcaption><img src="${b}"></figure>`);
        await page.screenshot({ path: path.join(runDirectory, `${brief}-${name}.png`), fullPage: true });
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  await writeFile(keyFile, JSON.stringify(key, null, 2));
}
