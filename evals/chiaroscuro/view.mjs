// Opens a pair as the real pages at full size, switching between A and B in place.
// Usage: node view.mjs <run directory> [port] [host], then open /<pair>, such as /article-2.
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const [runDirectory, port = "4600", host = "127.0.0.1"] = process.argv.slice(2);
const key = JSON.parse(await readFile(path.join(runDirectory, "key.json"), "utf8"));
const { builds } = JSON.parse(await readFile(path.join(runDirectory, "run.json"), "utf8"));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };

const viewer = (pair) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${pair}</title>
<style>
  body{margin:0;height:100dvh;display:flex;flex-direction:column;background:#777;font:500 14px system-ui}
  nav{display:flex;justify-content:center;gap:24px;padding:8px;background:#222}
  nav div{display:flex;gap:4px}
  button{font:inherit;min-width:44px;min-height:36px;padding:0 14px;border:0;border-radius:6px;background:#444;color:#fff;cursor:pointer}
  button[aria-pressed=true]{background:#fff;color:#000}
  main{flex:1;position:relative}
  iframe{position:absolute;inset:0;margin:auto;width:100%;height:100%;border:0;background:#fff}
  .phone iframe{width:min(390px,100%)}
  iframe:not(.on){visibility:hidden}
</style>
<nav><div><button data-side="A">A</button><button data-side="B">B</button></div><div><button data-size="desktop">Desktop</button><button data-size="phone">Phone</button></div></nav>
<main><iframe title="A" src="/${pair}/A/"></iframe><iframe title="B" src="/${pair}/B/"></iframe></main>
<script>
  const frames = Object.fromEntries([...document.querySelectorAll("iframe")].map((frame) => [frame.title, frame]));
  const press = (name, value) => document.querySelectorAll("[data-" + name + "]").forEach((b) => b.setAttribute("aria-pressed", b.dataset[name] === value));
  let side;
  const range = (w) => w.document.documentElement.scrollHeight - w.innerHeight;
  function show(next) {
    // Arrive at the same place in the other page.
    if (side && side !== next) {
      const from = frames[side].contentWindow, to = frames[next].contentWindow;
      to.scrollTo({ top: range(from) > 0 ? (from.scrollY / range(from)) * range(to) : 0, behavior: "instant" });
    }
    side = next;
    for (const [name, frame] of Object.entries(frames)) frame.classList.toggle("on", name === side);
    press("side", side);
  }
  function size(value) { document.querySelector("main").className = value; press("size", value); }
  const onKey = (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.target.closest?.("input,textarea,select")) return;
    const name = event.key.toUpperCase();
    if (frames[name]) show(name);
  };
  addEventListener("keydown", onKey);
  for (const frame of Object.values(frames)) {
    const listen = () => frame.contentWindow.addEventListener("keydown", onKey);
    frame.addEventListener("load", listen);
    if (frame.contentDocument?.readyState === "complete") listen();
  }
  document.querySelector("nav").addEventListener("click", ({ target }) => { if (target.dataset.side) show(target.dataset.side); if (target.dataset.size) size(target.dataset.size); });
  show("A"); size("desktop");
</script></html>`;

createServer(async (request, response) => {
  const [, pair, side, ...rest] = decodeURIComponent(new URL(request.url, "http://x").pathname).split("/");
  if (!Object.hasOwn(key, pair)) return response.writeHead(404).end("No such pair");
  if (!side) return response.writeHead(200, { "content-type": types[".html"] }).end(viewer(pair));
  const build = builds.find(({ brief, run, skill }) => `${brief}-${run}` === pair && skill === key[pair][side]);
  if (!build) return response.writeHead(404).end("No such side");
  const dist = path.resolve(runDirectory, build.id, "dist");
  const file = path.resolve(dist, rest.join("/") || "index.html");
  if (!file.startsWith(dist + path.sep) || !existsSync(file)) return response.writeHead(404).end("Not found");
  const extension = path.extname(file);
  let body = await readFile(file);
  // Builds expect to sit at the root of a site.
  if ([".html", ".js", ".css"].includes(extension)) body = body.toString().replaceAll("/assets/", `/${pair}/${side}/assets/`);
  response.writeHead(200, { "content-type": types[extension] ?? "application/octet-stream", "cache-control": "no-store" }).end(body);
}).listen(Number(port), host, () => console.log(`http://${host}:${port}/${Object.keys(key).sort()[0]}`));
