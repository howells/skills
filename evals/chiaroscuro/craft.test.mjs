import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";
import { checkPage } from "./craft-page.mjs";
import { checkSource } from "./craft-source.mjs";

const CLEAN = `<style>:root{--color-brand:#05505c}body{margin:16px;font:400 16px sans-serif;-webkit-font-smoothing:antialiased;color:#111;background:#fff}button,input{height:44px;font:inherit}h1{font-size:20px}</style>
  <a href="#main">Skip to content</a><nav><a href="/">Home</a></nav><main id="main"><h1>Hives</h1>
  <form novalidate><label for="n">Name</label><br><input id="n" enterkeyhint="done" autocomplete="name"><button>Add</button></form></main>
  <script>document.querySelector("form").onsubmit=(e)=>{e.preventDefault();n.setAttribute("aria-invalid","true");n.setAttribute("aria-describedby","e");n.insertAdjacentHTML("afterend","<p id=e>Enter a name</p>");n.focus()}</script>`;

const FAULTY = `<style>:root{--color-brand:#05505c}body{margin:16px;font:400 16px sans-serif;background:#fff}ul{list-style:none}*:focus{outline:none!important}
  .wrap{width:60px;height:auto}.r{border:1px solid #000;width:100px;height:60px}</style>
  <nav><a href="/">Home</a></nav><main><h1>Hives</h1><h3>Later</h3>
  <p style="color:#bbb">Pale words</p><p style="color:var(--color-brand)">Static teal</p><p>Wait...</p>
  <p style="width:1200px">${"A long line of ordinary reading text that keeps going well past the edge of comfort. ".repeat(4)}</p>
  <div style="background:linear-gradient(red,blue);height:40px">Gradient</div>
  <button class="wrap">Add another hive</button><button style="height:20px">Tiny</button><button style="height:33px">Mid</button><button style="height:50px">Big</button>
  ${[4, 8, 12, 20].map((radius) => `<div class="r" style="border-radius:${radius}px">x</div>`).join("")}
  <svg width="24" height="24" viewBox="0 0 24 24" stroke="black" stroke-width="1"><path d="M0 0h9"/></svg><svg width="24" height="24" viewBox="0 0 24 24" stroke="black" stroke-width="3"><path d="M0 0h9"/></svg>
  <div style="border:1px solid #000;border-radius:8px"><table><thead><tr><th>Item<th>Weight</thead><tbody><tr><td>Rye<td>12 kg<tr><td>Oats<td>9 kg</tbody></table></div>
  <ul><li>One</ul>
  <form novalidate onsubmit="event.preventDefault()"><label>Email <input name="email" placeholder="Email"></label><input type="password" name="password"><button>Send</button></form></main>`;

let browser;
let server;
let url;
before(async () => {
  browser = await chromium.launch();
  server = createServer((request, response) => response.setHeader("content-type", "text/html").end(`<!doctype html><html lang="en"><meta charset="utf-8"><link rel="icon" href="data:,"><meta name="viewport" content="width=device-width"><title>Test</title>${request.url === "/faulty" ? FAULTY : CLEAN}`));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { await browser.close(); server.close(); });

describe("craft", { concurrency: true }, () => {
  test("a clean page has no faults", async () => assert.deepEqual(await checkPage(browser, `${url}/clean`), {}));

  test("each planted fault is found", async () => {
    assert.deepEqual(Object.keys(await checkPage(browser, `${url}/faulty`)).sort(), [
      "color: action colour on something static", "color: contrast below the minimum", "color: gradients and glows",
      "components: button label wraps", "components: icons drawn at different weights", "components: numbers not right-aligned",
      "components: table inside a card", "components: too many control heights", "components: too many corner sizes",
      "forms: browser can't fill it in", "forms: email gets spellchecked or capitalised", "forms: empty form shows no error", "forms: field without a label",
      "forms: no name for the phone's action key", "forms: no way to see the password", "forms: phone shows the wrong keyboard", "forms: placeholder repeats the label",
      "interaction: focus can't be seen", "interaction: no skip link before the navigation",
      "layout: breaks when words get longer", "layout: lines too long to read", "layout: scrolls sideways at 320px",
      "tailwind: antialiased not set on the root", "tailwind: list loses its meaning in Safari",
      "type: figures that don't line up", "type: heading levels skip", "type: straight quotes or three dots",
    ].sort());
  });

  test("clean classes pass and faulty ones don't", () => {
    assert.deepEqual(checkSource(`<button className="size-4 ps-2 sm:gap-3 bg-brand duration-200 z-10 text-start" onClick={go}>`, "::selection{color:inherit}"), {});
    const faulty = `<div className="p-[13px] sm:text-[15px] bg-gradient-to-r leading-tight space-y-2 z-[99] hover:ml-2 h-screen order-2 bg-red-50 transition-all duration-500 data-closed:scale-0 h-4 w-4" onClick={() => go()}>`;
    assert.equal(Object.keys(checkSource(faulty, "")).length, 16);
  });
});
