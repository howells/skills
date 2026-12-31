import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";
import { checkPage } from "./craft-page.mjs";
import { checkSource } from "./craft-source.mjs";

// The first row fits either way. The next two lose space at opposite edges.
const records = (gap) => `<table style="width:240px;table-layout:fixed;border-spacing:0;font:16px/20px sans-serif">
  <thead><tr><th>Store<th>Delivery</thead><tbody>
  <tr><td style="height:48px;padding:0">South<td>Monday
  <tr><td>West<td style="height:48px;padding:${gap} 0 12px">Collect from the warehouse on Thursday
  <tr><td style="padding:0;border-bottom:1px solid"><span style="display:block;padding:12px 0 ${gap}">Warehouse by the eastern railway station</span><td>Saturday
  </tbody></table>`;

const CLEAN = `<style>:root{--color-brand:#05505c}body{margin:16px;font:400 16px sans-serif;color:#111;background:#fff}button,input{height:44px;font:inherit}h1{font-size:20px}</style>
  <a href="#main">Skip to content</a><nav><a href="/">Home</a></nav><main id="main"><h1>Hives</h1>
  ${records("12px")}
  <form novalidate><label for="n">Name</label><br><input id="n" enterkeyhint="done" autocomplete="name"><button>Add</button></form></main>
  <script>document.querySelector("form").onsubmit=(e)=>{e.preventDefault();n.setAttribute("aria-invalid","true");n.setAttribute("aria-describedby","e");n.insertAdjacentHTML("afterend","<p id=e>Enter a name</p>");n.focus()}</script>`;

const FAULTY = `<style>:root{--color-brand:#05505c}body{margin:16px;font:400 16px sans-serif;background:#fff}ul{list-style:none}*:focus{outline:none!important}
  .wrap{width:60px;height:auto}.r{border:1px solid #000;width:100px;height:60px}</style>
  <nav><a href="/">Home</a></nav><main><h1>Hives</h1><h3>Later</h3>
  ${records("0")}
  <p style="color:#bbb">Pale words</p><p style="color:var(--color-brand)">Static teal</p><p style="color:var(--color-brand)">More static teal</p><p>Wait...</p>
  <p style="width:1200px">${"A long line of ordinary reading text that keeps going well past the edge of comfort. ".repeat(4)}</p>
  <div style="background:linear-gradient(red,blue);height:40px">Gradient</div>
  <button class="wrap">Add another hive</button><button style="height:20px">Tiny</button><button style="height:33px">Mid</button><button style="height:50px">Big</button>
  ${[4, 8, 12, 20].map((radius) => `<div class="r" style="border-radius:${radius}px">x</div>`).join("")}
  <svg width="24" height="24" viewBox="0 0 24 24" stroke="black" stroke-width="1"><path d="M0 0h9"/></svg><svg width="24" height="24" viewBox="0 0 24 24" stroke="black" stroke-width="3"><path d="M0 0h9"/></svg>
  <div style="border:1px solid #000;border-radius:8px"><table><thead><tr><th>Item<th>Weight</thead><tbody><tr><td>Rye<td>12 kg<tr><td>Oats<td>9 kg</tbody></table></div>
  <ul><li>One</ul>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'/%3E" style="width:300px;height:100px">
  <section style="opacity:0">Waiting to fade in</section>
  <p style="font-size:15px;line-height:1.3;width:500px">${"Ordinary words that carry on for a good while. ".repeat(8)}</p>
  ${["red", "green", "blue", "black"].map((color) => `<a href="/" style="background:${color};color:#fff;padding:8px 12px">Go</a>`).join("")}
  <div style="height:2500px"></div><img alt="" width="300" height="200" src="/photo.svg">
  <form novalidate onsubmit="event.preventDefault()"><label>Email <input name="email" placeholder="Email"></label><input type="password" name="password"><button>Send</button></form></main>`;

let browser;
let server;
let url;
before(async () => {
  browser = await chromium.launch();
  server = createServer((request, response) => request.url === "/photo.svg" ? response.setHeader("content-type", "image/svg+xml").end(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"/>`) : response.setHeader("content-type", "text/html").end(`<!doctype html><html lang="en"><meta charset="utf-8"><link rel="icon" href="data:,"><meta name="viewport" content="width=device-width"><title>Test</title>${request.url === "/faulty" ? FAULTY : CLEAN}`));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { await browser.close(); server.close(); });

describe("craft", { concurrency: true }, () => {
  test("a clean page has no faults", async () => assert.deepEqual(await checkPage(browser, `${url}/clean`), {}));

  test("each planted fault is found", async () => {
    const faults = await checkPage(browser, `${url}/faulty`, { colorSchemes: ["light", "dark"] });
    assert.deepEqual(faults["components: wrapped text touches the row edge"], [
      "Collect from the warehouse on Thursday", "Warehouse by the eastern railway station",
    ]);
    assert.deepEqual(Object.keys(faults).sort(), [
      "color: action colour on something static", "color: contrast below the minimum", "color: gradients and glows",
      "color: browser bar doesn't follow the theme", "color: contrast below the minimum in dark mode", "color: no dark mode", "color: scrollbars and controls stay light in dark mode",
      "components: photo stretched", "components: photo with no set size, so the page jumps", "components: photo without a description", "components: photos far down load straight away",
      "marketing: hidden until you scroll", "marketing: too many kinds of button", "type: long text set too tight", "type: long text too small",
      "components: button label wraps", "components: icons drawn at different weights", "components: numbers not right-aligned",
      "components: table inside a card", "components: too many control heights", "components: too many corner sizes",
      "components: wrapped text touches the row edge",
      "forms: browser can't fill it in", "forms: email gets spellchecked or capitalised", "forms: empty form shows no error", "forms: field without a label",
      "forms: no name for the phone's action key", "forms: no way to see the password", "forms: phone shows the wrong keyboard", "forms: placeholder repeats the label",
      "interaction: focus can't be seen", "interaction: no skip link before the navigation",
      "layout: breaks when words get longer", "layout: lines too long to read", "layout: scrolls sideways at 320px",
      "tailwind: list loses its meaning in Safari",
      "type: figures that don't line up", "type: heading levels skip", "type: straight quotes or three dots",
    ].sort());
  });

  test("clean classes pass and faulty ones don't", () => {
    assert.deepEqual(checkSource(`<button className="size-4 ps-2 sm:gap-3 bg-brand duration-200 z-10 text-start" onClick={go}>`, ""), {});
    const faulty = `<div className="p-[13px] sm:text-[15px] bg-gradient-to-r leading-tight space-y-2 z-[99] hover:ml-2 h-screen order-2 bg-red-50 transition-all duration-500 data-closed:scale-0 h-4 w-4 ease-in transition-[height] animate-spin" onClick={() => go()}>`;
    assert.equal(Object.keys(checkSource(faulty, "")).length, 18);
  });
});
