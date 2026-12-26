import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";
import { measure } from "./measure.mjs";

const brief = { names: ["The Copper Kettle Café"], mainContent: "Main content", mustShow: { "the rule": "twelve" } };
const page = (body) => `data:text/html,${encodeURIComponent(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:16px;font:400 16px sans-serif}h1,h2{font:600 16px sans-serif}button,a,input{min-height:44px;min-width:44px}</style>${body}`)}`;

let browser;
before(async () => { browser = await chromium.launch(); });
after(() => browser.close());

describe("measure", { concurrency: true }, () => {
test("a clean page has nothing to report", async () => {
  const { desktop, phone, errors } = await measure(browser, page(`<h1>Main content</h1><article style="display:contents"><p>At least twelve characters</p></article><button style="background:#05505c;color:#fff;border:0">Create project</button>`), brief);
  assert.deepEqual(errors, []);
  for (const seen of [desktop, phone]) {
    assert.equal(seen.words, 8);
    for (const key of ["underHeadings"]) assert.equal(seen[key].length, 1);
    for (const key of ["repeated", "separators", "caps", "tracked", "mono", "badges", "smallTargets", "missing"]) assert.deepEqual(seen[key], [], key);
    assert.deepEqual(seen.filledButtons, ["Create project"]);
    assert.equal(seen.nestedBoxes + seen.stripes + seen.sidewaysOverflow, 0);
  }
});

test("each planted fault is counted once", async () => {
  const { desktop, phone } = await measure(browser, page(`
    <h1>Settings</h1><p>Choose how we keep in touch with you.</p>
    <p style="text-transform:uppercase">Overview</p>
    <p style="letter-spacing:.1em">Spaced out</p>
    <p style="font-family:monospace">Label here</p><code>npm i</code>
    <p>Design · 4 min</p>
    <p>14 orders</p><p>14 orders</p><p>05:15</p><p>05:15</p><p>The Copper Kettle Café</p>
    <span style="position:absolute;width:1px;height:1px;overflow:hidden">Only for screen readers to hear</span>
    <div style="border:1px solid #ccc;padding:20px"><div style="box-shadow:0 0 0 1px #ccc;padding:20px;height:40px">Inner</div></div>
    <div style="border-left:4px solid teal;height:40px">Edge</div>
    <span style="display:inline-block;background:#dfe;border-radius:9px;padding:2px 8px">Active</span>
    <button style="min-height:0;min-width:0;height:20px">Tiny</button>
    <div style="width:600px">Wide</div>`), brief);
  assert.deepEqual(desktop.underHeadings, ["Choose how we keep in touch with you."]);
  assert.deepEqual(desktop.supporting, ["Choose how we keep in touch with you."]);
  assert.deepEqual(desktop.caps, ["Overview"]);
  assert.deepEqual(desktop.tracked, ["Spaced out"]);
  assert.deepEqual(desktop.mono, ["Label here"]);
  assert.deepEqual(desktop.separators, ["Design · 4 min"]);
  assert.deepEqual(desktop.repeated, ["14 orders (2)"]);
  assert.deepEqual(desktop.badges, ["Active"]);
  assert.equal(desktop.nestedBoxes, 1);
  assert.equal(desktop.stripes, 1);
  assert.deepEqual(desktop.missing, ["the rule"]);
  assert.equal(desktop.mainContentTop, null);
  assert.ok(!desktop.strings.join().includes("screen readers"));
  assert.deepEqual(phone.smallTargets, ["Tiny"]);
  assert.ok(phone.sidewaysOverflow > 200);
});

test("padding from a pseudo-element or a label counts towards a touch target", async () => {
  const { phone } = await measure(browser, page(`
    <style>.big{border:0;padding:0;position:relative;min-height:0;min-width:0;width:20px;height:20px}.big::after{content:"";position:absolute;inset:-12px}</style>
    <div style="padding:40px"><button class="big" aria-label="Close"></button></div>
    <label style="display:flex;height:48px;align-items:center"><input type="checkbox" style="min-height:0;min-width:0">Email</label>
    <div style="border:1px solid;height:44px;box-sizing:border-box;display:flex"><input aria-label="Name" style="min-height:0;border:0;padding:0"></div>`), brief);
  assert.deepEqual(phone.smallTargets, []);
});
});
