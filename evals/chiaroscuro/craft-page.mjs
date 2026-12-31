// The rules in chiaroscuro that show on the rendered page or when someone uses it.
import AxeBuilder from "@axe-core/playwright";
import { DESKTOP, PHONE } from "./viewports.mjs";

// Runs in the page, so it can't use anything outside its own body.
function look() {
  const faults = {};
  const add = (check, what) => (faults[check] ??= []).push(what);
  const seen = (el) => {
    const box = el.getBoundingClientRect();
    return box.width > 1 && box.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const all = [...document.body.querySelectorAll("*")].filter(seen);
  const elements = all.filter((el) => !el.closest("svg"));
  const name = (el) => (el.getAttribute("aria-label") ?? el.innerText ?? "").trim().replace(/\s+/g, " ").slice(0, 50) || el.tagName.toLowerCase();
  const ownText = (el) => [...el.childNodes].filter((node) => node.nodeType === 3).map((node) => node.textContent).join(" ").trim();
  // Measure the words themselves, including lines inside links and other wrappers.
  const textBoxes = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const boxes = [];
    while (walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      for (const box of range.getClientRects()) {
        if (box.width > 1) boxes.push({ box, parent: walker.currentNode.parentElement });
      }
    }
    return boxes;
  };
  const lineCount = (boxes) => {
    const tops = boxes.map(({ box }) => box.top);
    return tops.sort((a, b) => a - b).filter((top, index) => index === 0 || top - tops[index - 1] > 8).length;
  };
  const lines = (el) => lineCount(textBoxes(el));
  const texts = elements.filter((el) => ownText(el) && !el.matches("script, style, option"));
  const probe = document.createElement("i");
  document.body.append(probe);
  probe.style.color = "var(--color-brand)";
  const brand = getComputedStyle(probe).color;
  probe.remove();
  const staticBrand = new Set();
  const interactive = "a[href], button, input, select, textarea, label, summary, [role=button], [role=tab], [role=option], [role=radio], [role=switch], [role=checkbox]";

  for (const el of texts) {
    const style = getComputedStyle(el);
    const text = ownText(el);
    if (style.color === brand && !el.closest(interactive)) staticBrand.add(text);
    if (/\.\.\./.test(text) || /\w'\w|"\w/.test(text)) add("type: straight quotes or three dots", text.slice(0, 50));
    if (/\d/.test(text) && /^[\d\s:.,£$€%+-]+(?:[a-z]{1,3})?$/i.test(text) && el.closest("td, dd, time, li, [role=cell]") && !style.fontVariantNumeric.includes("tabular-nums")) add("type: figures that don't line up", text);
    if (text.length > 90 && el.getBoundingClientRect().width / (parseFloat(style.fontSize) * 0.48) > 85 && lines(el) > 1) add("layout: lines too long to read", text.slice(0, 50));
  }
  for (const el of elements) {
    const style = getComputedStyle(el);
    if (/gradient/.test(style.backgroundImage)) add("color: gradients and glows", name(el));
    if (/blur\((?:2[5-9]|[3-9]\d|\d{3})/.test(style.filter)) add("color: gradients and glows", name(el));
  }
  for (const el of elements.filter((node) => node.matches("button, [role=button], [role=tab]") && (node.innerText ?? "").trim().split(/\s+/).length <= 4)) {
    if (el.children.length < 2 && !el.querySelector("p, div, br, svg") && lines(el) > 1) add("components: button label wraps", name(el));
  }

  const radii = new Set();
  for (const el of elements) {
    const style = getComputedStyle(el);
    const radius = parseFloat(style.borderTopLeftRadius);
    const box = el.getBoundingClientRect();
    const drawn = style.boxShadow !== "none" || parseFloat(style.borderTopWidth) > 0 || !/^rgba\(.*, 0\)$|\/ 0\)$|transparent/.test(style.backgroundColor);
    if (drawn && radius > 0 && radius < Math.min(box.width, box.height) / 2 - 1) radii.add(radius);
  }
  if (radii.size > 3) add("components: too many corner sizes", [...radii].sort((a, b) => a - b).join(", "));

  const controls = elements.filter((el) => el.matches("button, select, input:not([type=checkbox], [type=radio], [type=range], [type=file], [type=hidden])") && !el.closest("header nav"));
  const heights = new Set(controls.map((el) => ({ el, style: getComputedStyle(el), height: Math.round(el.getBoundingClientRect().height) }))
    .filter(({ style, height }) => height <= 60 && (style.boxShadow !== "none" || parseFloat(style.borderTopWidth) > 0 || !/^rgba\(.*, 0\)$|\/ 0\)$|transparent/.test(style.backgroundColor)))
    .map(({ height }) => height));
  if (heights.size > 2) add("components: too many control heights", [...heights].sort((a, b) => a - b).join(", "));

  const strokes = new Set();
  for (const svg of all.filter((el) => el.matches("svg") && el.getBoundingClientRect().width <= 32)) {
    const size = svg.viewBox.baseVal?.width;
    const width = parseFloat(getComputedStyle(svg).strokeWidth);
    if (size && getComputedStyle(svg).stroke !== "none") strokes.add((width * svg.getBoundingClientRect().width / size).toFixed(1));
  }
  if (Math.max(...strokes) - Math.min(...strokes) > 0.7) add("components: icons drawn at different weights", [...strokes].sort().join(", "));

  for (const cell of elements.filter((el) => el.matches("tbody td, tbody th, [role=cell], [role=gridcell]"))) {
    // A grid can put the padding on the row. Ignore hidden text and lines beyond a clamp.
    const row = cell.closest("[role=row]");
    const edge = row && seen(row) ? row : cell;
    const bounds = edge.getBoundingClientRect();
    const boxes = textBoxes(cell).filter(({ box, parent }) => box.top >= bounds.top && box.bottom <= bounds.bottom && seen(parent));
    if (lineCount(boxes) < 2) continue;
    const style = getComputedStyle(edge);
    const top = bounds.top + parseFloat(style.borderTopWidth);
    const bottom = bounds.bottom - parseFloat(style.borderBottomWidth);
    // Line spacing belongs to the type. Only the space beyond it separates rows.
    const touches = boxes.some(({ box, parent }) => {
      const lineHeight = parseFloat(getComputedStyle(parent).lineHeight);
      const leading = Number.isFinite(lineHeight) ? (lineHeight - box.height) / 2 : 0;
      return Math.min(box.top - top, bottom - box.bottom) <= leading + 1;
    });
    if (touches) add("components: wrapped text touches the row edge", name(cell));
  }

  for (const table of elements.filter((el) => el.matches("table"))) {
    const rows = [...table.querySelectorAll("tbody tr")].filter((row) => row.cells.length > 1);
    const columns = Math.max(0, ...rows.map((row) => row.cells.length));
    for (let index = 1; index < columns; index += 1) {
      const heading = table.tHead?.rows[0]?.cells[index]?.innerText ?? "";
      const cells = rows.map((row) => row.cells[index]).filter((cell) => cell && seen(cell) && cell.innerText.trim());
      if (!/number|no\.|ref|\bid\b|accession/i.test(heading) && cells.length > 1 && cells.every((cell) => /^[£$€+-]?[\d,.]+\s?(?:%|kg|g|l|ml)?$/.test(cell.innerText.trim())) && cells.some((cell) => !/right|end/.test(getComputedStyle(cell).textAlign))) add("components: numbers not right-aligned", cells[0].innerText.trim());
    }
    for (let box = table.parentElement; box && box !== document.body; box = box.parentElement) {
      const style = getComputedStyle(box);
      if (parseFloat(style.borderTopLeftRadius) > 0 && (style.boxShadow !== "none" || parseFloat(style.borderTopWidth) > 0 || !/^rgba\(.*, 0\)$|\/ 0\)$|transparent/.test(style.backgroundColor))) { add("components: table inside a card", name(table)); break; }
    }
  }

  for (const field of elements.filter((el) => el.matches("input"))) {
    const label = [...(field.labels ?? [])].map((el) => el.innerText.trim().toLowerCase()).join(" ");
    const about = `${label} ${field.name} ${field.id}`.toLowerCase();
    if (field.placeholder && label && label.startsWith(field.placeholder.toLowerCase())) add("forms: placeholder repeats the label", field.placeholder);
    if (/e-?mail/.test(about) && field.type !== "checkbox") {
      if (field.type !== "email" && field.inputMode !== "email") add("forms: phone shows the wrong keyboard", label || field.name);
      if (field.spellcheck || !field.autocapitalize) add("forms: email gets spellchecked or capitalised", label || field.name);
    }
    if (/password|e-?mail|^name|full name|your name|postcode|address/.test(about) && !field.autocomplete && !["checkbox", "radio"].includes(field.type)) add("forms: browser can't fill it in", label || field.name);
    if (field.type === "password" && !elements.some((el) => el.matches("button, input[type=checkbox]") && /show|hide|reveal/i.test(`${el.getAttribute("aria-label")} ${el.innerText} ${[...(el.labels ?? [])].map((l) => l.innerText)}`))) add("forms: no way to see the password", label || field.name);
    if (["text", "email", "search", "tel", "password"].includes(field.type) && !field.enterKeyHint) add("forms: no name for the phone's action key", label || field.name);
  }

  for (const photo of elements.filter((el) => el.matches("img") && el.getBoundingClientRect().width > 80)) {
    const box = photo.getBoundingClientRect();
    if (!photo.hasAttribute("alt")) add("components: photo without a description", photo.src.slice(-40));
    if (!(photo.getAttribute("width") && photo.getAttribute("height")) && getComputedStyle(photo).aspectRatio === "auto" && !["absolute", "fixed"].includes(getComputedStyle(photo).position)) add("components: photo with no set size, so the page jumps", photo.src.slice(-40));
    if (box.top > innerHeight * 2 && !photo.src.startsWith("data:") && photo.loading !== "lazy") add("components: photos far down load straight away", photo.src.slice(-40));
    if (getComputedStyle(photo).objectFit === "fill" && photo.naturalWidth && Math.abs(box.width / box.height - photo.naturalWidth / photo.naturalHeight) > 0.05) add("components: photo stretched", photo.src.slice(-40));
  }
  for (const el of document.querySelectorAll("section, section > *, main > *")) if (getComputedStyle(el).opacity === "0" && el.innerText?.trim()) add("marketing: hidden until you scroll", el.innerText.slice(0, 40));

  const buttonLooks = new Set(elements.filter((el) => el.matches("button, a[href]") && ownText(el)).map((el) => getComputedStyle(el))
    .filter((style) => parseFloat(style.paddingLeft) >= 8 && (style.boxShadow !== "none" || parseFloat(style.borderTopWidth) > 0 || !/^rgba\(.*, 0\)$|\/ 0\)$|transparent/.test(style.backgroundColor)))
    .map((style) => [style.backgroundColor, style.color, style.boxShadow, style.borderTopWidth].join()));
  if (buttonLooks.size > 3) add("marketing: too many kinds of button", `${buttonLooks.size} looks`);

  // Marking the one chosen or best item is allowed.
  if (staticBrand.size > 1) add("color: action colour on something static", [...staticBrand].join(", "));

  for (const text of elements.filter((el) => el.matches("article p, main p") && el.innerText.length > 250)) {
    const style = getComputedStyle(text);
    if (parseFloat(style.lineHeight) / parseFloat(style.fontSize) < 1.55) add("type: long text set too tight", text.innerText.slice(0, 40));
    if (parseFloat(style.fontSize) < (text.closest("article") ? 17 : 16)) add("type: long text too small", text.innerText.slice(0, 40));
  }

  for (const list of elements.filter((el) => el.matches("ul, ol"))) if (getComputedStyle(list).listStyleType === "none" && list.getAttribute("role") !== "list") add("tailwind: list loses its meaning in Safari", name(list).slice(0, 30));
  return faults;
}

const AXE = {
  "color-contrast": "color: contrast below the minimum",
  "heading-order": "type: heading levels skip",
  "page-has-heading-one": "type: heading levels skip",
  "empty-heading": "type: heading levels skip",
  label: "forms: field without a label",
  "select-name": "forms: field without a label",
  "button-name": "interaction: control without a name",
  "link-name": "interaction: control without a name",
  "label-content-name-mismatch": "interaction: spoken name differs from the visible one",
  "nested-interactive": "interaction: control inside a control",
};

const merge = (into, faults) => { for (const [check, what] of Object.entries(faults)) into[check] = [...new Set([...(into[check] ?? []), ...what])]; };

async function tabThrough(page) {
  const faults = {};
  const add = (check, what) => (faults[check] ??= []).push(what);
  // Smooth scrolling would still be on its way when we look.
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important }" });
  await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
  const visited = new Set();
  for (let step = 0; step < 40; step += 1) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate((index) => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      if (el.dataset.evalStop) return { again: true };
      el.dataset.evalStop = String(index);
      const target = el.getBoundingClientRect().width > 5 ? el : el.closest("label") ?? el.labels?.[0] ?? el.parentElement;
      const box = target.getBoundingClientRect();
      const points = [[0.5, 0.5], [0.15, 0.5], [0.85, 0.5], [0.5, 0.2], [0.5, 0.8]].map(([x, y]) => document.elementFromPoint(box.left + box.width * x, box.top + box.height * y));
      const near = target.closest("label") ?? target.parentElement;
      return {
        name: (el.getAttribute("aria-label") ?? el.innerText ?? el.labels?.[0]?.innerText ?? el.name ?? el.tagName).trim().slice(0, 40) || el.tagName,
        first: el.matches("a[href^='#']"),
        covered: !points.some((hit) => hit && (target.contains(hit) || near.contains(hit))),
      };
    }, step);
    if (!stop || stop.again) break;
    if (step === 0 && !stop.first && await page.evaluate(() => Boolean(document.querySelector("nav")) && !document.querySelector("main nav"))) add("interaction: no skip link before the navigation", stop.name);
    if (stop.covered) { add("interaction: focus lands out of sight", stop.name); continue; }
    if (visited.has(stop.name)) continue;
    visited.add(stop.name);
    // The whole window, because a row can carry the ring for the link inside it.
    const focused = await page.screenshot({ animations: "disabled" });
    await page.evaluate(() => document.activeElement.blur());
    const blurred = await page.screenshot({ animations: "disabled" });
    if (focused.equals(blurred)) add("interaction: focus can't be seen", stop.name);
  }
  return faults;
}

async function submitEmpty(page) {
  const faults = {};
  const field = page.locator("form input:is([type=text], [type=email], :not([type]))").filter({ visible: true });
  if ((await field.count()) === 0 || (await field.first().inputValue()) !== "") return faults;
  const before = page.url();
  await field.first().focus();
  await field.first().evaluate((el) => { el.dataset.evalStart = ""; });
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => {
    const invalid = [...document.querySelectorAll("[aria-invalid=true]")];
    return {
      invalid: invalid.length,
      native: document.querySelectorAll("form:not([novalidate]) :is(input, select, textarea):invalid").length,
      linked: invalid.every((el) => (el.getAttribute("aria-describedby") ?? el.getAttribute("aria-errormessage") ?? "").split(" ").some((id) => document.getElementById(id)?.innerText.trim())),
      // A summary of the problems, or the first choice in a group, is as good a place to land as the field.
      moved: invalid.includes(document.activeElement) || (document.activeElement !== document.body && !document.activeElement.matches("[data-eval-start], [type=submit]")),
    };
  });
  if (!after.invalid) faults[after.native ? "forms: relies on the browser's error bubble" : "forms: empty form shows no error"] = [before];
  else {
    if (!after.linked) faults["forms: error not tied to its field"] = [before];
    if (!after.moved) faults["forms: focus doesn't go to the first error"] = [before];
  }
  return faults;
}

// Presses the first few controls in the page and tests any dialog that opens.
async function openDialogs(page, url) {
  const faults = {};
  const opened = "dialog[open], [role=dialog]";
  const triggers = page.locator("main :is(button, a[href])").filter({ visible: true });
  const count = Math.min(4, await triggers.count());
  for (let index = 0; index < count; index += 1) {
    await page.goto(url, { waitUntil: "networkidle" });
    // An earlier press may have changed what the page starts with.
    if ((await triggers.count()) <= index) break;
    const trigger = triggers.nth(index);
    const name = (await trigger.innerText()).slice(0, 40);
    if (await trigger.isDisabled()) continue;
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(500);
    const dialog = page.locator(opened).filter({ visible: true });
    if ((await dialog.count()) === 0) continue;
    if (!(await page.evaluate((selector) => Boolean(document.activeElement?.closest(selector)), opened))) (faults["interaction: focus stays behind an open panel"] ??= []).push(name);
    if (await page.evaluate((selector) => ![...document.querySelectorAll(selector)].some((el) => ["auto", "scroll"].includes(getComputedStyle(el).overflowY) ? getComputedStyle(el).overscrollBehaviorY !== "auto" : [...el.querySelectorAll("*")].every((inner) => !["auto", "scroll"].includes(getComputedStyle(inner).overflowY) || getComputedStyle(inner).overscrollBehaviorY !== "auto")), opened)) (faults["interaction: page scrolls behind the panel"] ??= []).push(name);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
    if ((await dialog.count()) > 0) (faults["interaction: Escape doesn't close the panel"] ??= []).push(name);
    else if (await page.evaluate(() => document.activeElement === document.body)) (faults["interaction: focus is lost when the panel closes"] ??= []).push(name);
    break;
  }
  return faults;
}

// The page in a dark system setting: is it really dark, and does it still read?
async function checkDark(browser, url) {
  const faults = {};
  await Promise.all([DESKTOP, PHONE].map(async (viewport) => {
    const context = await browser.newContext({ viewport, colorScheme: "dark" });
    try {
      const page = await context.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      merge(faults, await page.evaluate(() => {
        const found = {};
        const canvas = document.createElement("canvas").getContext("2d");
        canvas.fillStyle = getComputedStyle(document.body).backgroundColor;
        canvas.fillRect(0, 0, 1, 1);
        if (canvas.getImageData(0, 0, 1, 1).data[1] > 90) found["color: no dark mode"] = ["body"];
        if (!getComputedStyle(document.documentElement).colorScheme.includes("dark")) found["color: scrollbars and controls stay light in dark mode"] = ["html"];
        if (document.querySelectorAll("meta[name=theme-color]").length < 2) found["color: browser bar doesn't follow the theme"] = ["meta"];
        return found;
      }));
      const { violations } = await new AxeBuilder({ page }).options({ runOnly: { type: "rule", values: ["color-contrast"] } }).analyze();
      for (const { nodes } of violations) merge(faults, { "color: contrast below the minimum in dark mode": nodes.map(({ html }) => html.slice(0, 120)) });
    } finally {
      await context.close();
    }
  }));
  return faults;
}

export async function checkPage(browser, url, { colorSchemes = ["light"] } = {}) {
  const faults = {};
  if (colorSchemes.includes("dark")) merge(faults, await checkDark(browser, url));
  const axe = { runOnly: { type: "rule", values: Object.keys(AXE) } };
  await Promise.all([["desktop", DESKTOP], ["phone", PHONE]].map(async ([kind, viewport]) => {
    const context = await browser.newContext({ viewport, ...(kind === "phone" && { isMobile: true, hasTouch: true }) });
    try {
      const page = await context.newPage();
      const open = async () => {
        await page.goto(url, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
      };
      await open();
      merge(faults, await page.evaluate(look));
      const { violations } = await new AxeBuilder({ page }).options(axe).analyze();
      for (const { id, nodes } of violations) merge(faults, { [AXE[id]]: nodes.map(({ html }) => html.slice(0, 120)) });
      if (kind === "phone") {
        await page.setViewportSize({ width: 320, height: PHONE.height });
        await page.waitForTimeout(200);
        const narrow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (narrow > 0) merge(faults, { "layout: scrolls sideways at 320px": [`${narrow}px`] });
        await page.setViewportSize(PHONE);
        // Other languages run about 40% longer.
        const longer = await page.evaluate(() => {
          for (const el of document.querySelectorAll("main button, main label, main th, main h1, main h2, main h3")) {
            for (const node of el.childNodes) if (node.nodeType === 3 && node.textContent.trim().length > 2) node.textContent += ` ${node.textContent.trim().slice(0, Math.ceil(node.textContent.trim().length * 0.4))}`;
          }
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        });
        if (longer > 0) merge(faults, { "layout: breaks when words get longer": [`${longer}px`] });
        return;
      }
      merge(faults, await tabThrough(page));
      await open();
      merge(faults, await submitEmpty(page));
      merge(faults, await openDialogs(page, url));
    } finally {
      await context.close();
    }
  }));
  return faults;
}
