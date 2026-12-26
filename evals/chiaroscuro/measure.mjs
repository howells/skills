// Measures the rules in chiaroscuro that a script can see on a rendered page.
// Usage: node measure.mjs <run directory>
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { preview } from "vite";
import { pairRun } from "./pair.mjs";
import { views } from "./viewports.mjs";

// Runs in the page, so it can't use anything outside its own body.
function inspect(names) {
  const INTERACTIVE = "a[href], button, input, select, textarea, summary, [role=button], [role=switch], [role=checkbox], [role=radio], [role=tab], [role=combobox]";
  const words = (text) => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  const hiddenFromSight = (el) => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return true;
    for (let node = el; node && node !== document.body; node = node.parentElement) {
      // An element laid out as its contents has no box of its own.
      if (getComputedStyle(node).display === "contents") continue;
      const box = node.getBoundingClientRect();
      if (box.width <= 1 && box.height <= 1) return true;
    }
    return false;
  };
  const block = (el) => {
    let node = el;
    while (node.parentElement && getComputedStyle(node).display === "inline") node = node.parentElement;
    return node;
  };

  const blocks = new Map();
  const styles = new Set();
  const caps = new Set();
  const tracked = new Set();
  const mono = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.replace(/\s+/g, " ").trim();
    const el = walker.currentNode.parentElement;
    if (!text || el.closest("script, style, select, noscript, svg") || hiddenFromSight(el)) continue;
    const owner = block(el);
    blocks.set(owner, [blocks.get(owner), text].filter(Boolean).join(" "));
    const style = getComputedStyle(el);
    styles.add(`${style.fontSize}/${style.fontWeight}`);
    if (/\p{L}{2}/u.test(text) && (style.textTransform === "uppercase" || style.fontVariantCaps !== "normal")) caps.add(text);
    if (/\b\p{Lu}{5,}\b/u.test(text)) caps.add(text);
    if (parseFloat(style.letterSpacing) > parseFloat(style.fontSize) * 0.02) tracked.add(text);
    if (/mono|courier|menlo|consolas/i.test(style.fontFamily) && !el.closest("code, kbd, pre")) mono.add(text);
  }

  const strings = [...blocks].map(([el, text]) => ({ el, text, words: words(text) }));
  const isHeading = (el) => Boolean(el.closest("h1, h2, h3, h4, h5, h6, legend"));
  const isLabel = (el) => el.matches("label, dt") || Boolean(el.closest("label"));
  // Names from the data, such as a customer or a notification, are content however long they are.
  const isName = (text) => names.includes(text);
  const isSupporting = ({ el, text, words: count }) =>
    count >= 4 && !isName(text) && !isHeading(el) && !el.closest("a[href], button, [role=alert]") && !(isLabel(el) && !/[.]$/.test(text));
  const supporting = strings.filter(isSupporting).map(({ text }) => text);
  const underHeadings = strings.filter((item, i) => i > 0 && isSupporting(item) && isHeading(strings[i - 1].el)).map(({ text }) => text);

  const seen = new Map();
  for (const { el, text, words: count } of strings) {
    // A lone value, such as a time in a timetable, can rightly appear more than once.
    if (count < 2 || isName(text) || el.closest("td, th")) continue;
    const key = text.toLowerCase().replace(/[.:]$/, "");
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  const repeated = [...seen].filter(([, count]) => count > 1).map(([text, count]) => `${text} (${count})`);
  const separators = strings.filter(({ text, words: count }) => count <= 14 && /\S\s*[·•|]\s*\S|\S\s+[–—-]\s+\p{L}/u.test(text)).map(({ text }) => text);

  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (color) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
    return canvas.getImageData(0, 0, 1, 1).data;
  };
  const luminance = ([r, g, b]) => {
    const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const visible = [...document.body.querySelectorAll("*")].filter((el) => !el.closest("svg") && !hiddenFromSight(el));
  const filledButtons = visible
    .filter((el) => el.matches("button, a[href], [role=button], input[type=submit]") && !el.matches("[role=switch], [role=checkbox], [role=radio], [role=tab]"))
    .filter((el) => {
      const color = rgba(getComputedStyle(el).backgroundColor);
      return color[3] > 200 && 1.05 / (luminance(color) + 0.05) >= 3 && el.innerText?.trim();
    })
    .map((el) => el.innerText.trim());

  const edges = (el) => {
    const s = getComputedStyle(el);
    const widths = ["Top", "Right", "Bottom", "Left"].map((side) => (s[`border${side}Style`] === "none" || rgba(s[`border${side}Color`])[3] < 10 ? 0 : parseFloat(s[`border${side}Width`])));
    const ring = s.boxShadow.split(/,(?![^(]*\))/).some((shadow) => /\b0px 0px 0px [1-9]/.test(shadow) && !/(rgba\(0, 0, 0, 0\)|\/ 0\))/.test(shadow));
    return { widths, boxed: ring || widths.filter(Boolean).length >= 3 };
  };
  const isBox = (el) => !el.matches(INTERACTIVE) && el.getBoundingClientRect().height > 48 && edges(el).boxed;
  const boxes = visible.filter(isBox);
  const nestedBoxes = boxes.filter((el) => boxes.some((outer) => outer !== el && outer.contains(el))).length;
  const stripes = visible.filter((el) => {
    const [top, right, bottom, left] = edges(el).widths;
    return el.getBoundingClientRect().height > 24 && ((left >= 2 && left > Math.max(top, right, bottom)) || (right >= 2 && right > Math.max(top, left, bottom)));
  }).length;
  const badges = strings
    .filter(({ el, words: count }) => {
      const s = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      return count <= 4 && box.height <= 30 && parseFloat(s.borderTopLeftRadius) > 0 && parseFloat(s.paddingLeft) > 0 && !el.closest(INTERACTIVE) && (rgba(s.backgroundColor)[3] > 10 || edges(el).boxed);
    })
    .map(({ text }) => text);

  const smallTargets = [];
  for (const el of visible.filter((node) => node.matches(INTERACTIVE) && !node.closest("p, [inert]") && !node.disabled)) {
    el.scrollIntoView({ block: "center", inline: "center" });
    const box = el.getBoundingClientRect();
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    const target = el.closest("label") ?? el;
    const hits = (px, py) => {
      const hit = document.elementFromPoint(px, py);
      return Boolean(hit) && (target.contains(hit) || (el.id !== "" && hit.closest("label")?.htmlFor === el.id));
    };
    const reach = (dx, dy) => {
      let distance = 0;
      while (distance < 44 && hits(x + dx * (distance + 1), y + dy * (distance + 1))) distance += 1;
      return distance;
    };
    // 40, not 44: the centre pixel and a 1px border on each side aren't counted.
    if (reach(-1, 0) + reach(1, 0) < 40 || reach(0, -1) + reach(0, 1) < 40) {
      smallTargets.push(el.getAttribute("aria-label") ?? el.innerText?.trim() ?? el.name ?? el.tagName);
    }
  }
  scrollTo(0, 0);

  return {
    words: strings.reduce((total, { words: count }) => total + count, 0),
    strings: strings.map(({ text }) => text),
    supporting, underHeadings, repeated, separators,
    caps: [...caps], tracked: [...tracked], mono: [...mono],
    typeStyles: [...styles].sort(),
    filledButtons, badges, nestedBoxes, stripes, smallTargets,
    sidewaysOverflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    pageHeight: document.documentElement.scrollHeight,
  };
}

async function firstTop(page, text) {
  const matches = page.getByText(text).filter({ visible: true });
  if ((await matches.count()) === 0) return null;
  const box = await matches.first().boundingBox();
  return box ? Math.round(box.y) : null;
}

export async function measure(browser, url, brief, screenshots) {
  const result = { errors: [] };
  await Promise.all(views(brief).map(async ({ name, viewport, colorScheme, touch }) => {
    const context = await browser.newContext({ viewport, colorScheme, deviceScaleFactor: 2, isMobile: touch, hasTouch: touch });
    try {
      const page = await context.newPage();
      page.on("pageerror", (error) => result.errors.push(`${name}: ${error.message}`));
      page.on("console", (message) => message.type() === "error" && result.errors.push(`${name}: ${message.text()}`));
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1000);
      const mainContentTop = await firstTop(page, brief.mainContent);
      const seen = await page.evaluate(inspect, brief.names);
      const text = seen.strings.join("\n");
      const missing = Object.entries(brief.mustShow).filter(([, pattern]) => !new RegExp(pattern, "i").test(text)).map(([what]) => what);
      result[name] = { ...seen, mainContentTop, missing };
      if (screenshots) {
        // The window keeps its size, because a photo set to fill it would grow with the page.
        // Sticky bars go where they end up, instead of over the content.
        await page.evaluate(async () => {
          for (const el of document.body.querySelectorAll("*")) {
            if (getComputedStyle(el).position === "sticky") Object.assign(el.style, { position: "relative", top: "auto", bottom: "auto" });
          }
          // Photos further down load only once they are near the screen.
          for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
            scrollTo({ top: y, behavior: "instant" });
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          scrollTo({ top: 0, behavior: "instant" });
        });
        await page.waitForLoadState("networkidle");
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(screenshots, `${name}.png`), fullPage: true });
      }
    } finally {
      await context.close();
    }
  }));
  return result;
}

const here = path.dirname(fileURLToPath(import.meta.url));

export async function measureRun(runDirectory) {
  const run = JSON.parse(await readFile(path.join(runDirectory, "run.json"), "utf8"));
  const browser = await chromium.launch();
  try {
    await Promise.all(run.builds.filter(({ ok }) => ok).map(async (build) => {
      const directory = path.join(runDirectory, build.id);
      const brief = JSON.parse(await readFile(path.join(here, "briefs", build.brief, "brief.json"), "utf8"));
      const server = await preview({ root: directory, configFile: false, logLevel: "error", preview: { port: 0, host: "127.0.0.1" } });
      try {
        const result = await measure(browser, server.resolvedUrls.local[0], brief, directory);
        await writeFile(path.join(directory, "measurements.json"), JSON.stringify(result, null, 2));
      } finally {
        await server.close();
      }
    }));
  } finally {
    await browser.close();
  }
  await writeFile(path.join(runDirectory, "summary.json"), JSON.stringify(await summarise(runDirectory, run), null, 2));
  await pairRun(runDirectory, run);
}

async function summarise(runDirectory, run) {
  const rows = [];
  for (const build of run.builds.filter(({ ok }) => ok)) {
    const { desktop, phone, errors } = JSON.parse(await readFile(path.join(runDirectory, build.id, "measurements.json"), "utf8"));
    rows.push({
      brief: build.brief, run: build.run, skill: build.skill, id: build.id,
      words: desktop.words, supporting: desktop.supporting.length, underHeadings: desktop.underHeadings.length,
      repeated: desktop.repeated.length, separators: desktop.separators.length,
      caps: desktop.caps.length + desktop.tracked.length, mono: desktop.mono.length, typeStyles: desktop.typeStyles.length,
      filled: desktop.filledButtons.length, badges: desktop.badges.length, nested: desktop.nestedBoxes, stripes: desktop.stripes,
      contentTop: desktop.mainContentTop, smallTargets: phone.smallTargets.length, overflow: phone.sidewaysOverflow,
      missing: [...new Set([...desktop.missing, ...phone.missing])].length, errors: errors.length,
    });
  }
  return rows.sort((a, b) => a.brief.localeCompare(b.brief) || a.run - b.run || a.skill.localeCompare(b.skill));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const runDirectory = process.argv[2];
  if (!runDirectory) throw new Error("Usage: node measure.mjs <run directory>");
  await measureRun(path.resolve(runDirectory));
}
