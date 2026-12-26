// Opens the built pages at full size, to rate each one. With two versions it switches between A and B in place.
// Usage: node view.mjs <run directory> [port] [host], then open /<page>, such as /article-2.
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const [runDirectory, port = "4600", host = "127.0.0.1"] = process.argv.slice(2);
const read = async (name) => JSON.parse(await readFile(path.join(runDirectory, name), "utf8"));
const key = await read("key.json");
const { builds } = await read("run.json");
const ratingsFile = path.join(runDirectory, "ratings.json");
const ratings = existsSync(ratingsFile) ? await read("ratings.json") : {};
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2" };

// Which version is on each side. A page built with one version has only side A.
const pages = Object.fromEntries(Object.entries(Object.groupBy(builds.filter(({ ok }) => ok), ({ brief, run }) => `${brief}-${run}`)).sort().map(([name, [first]]) => [name, key[name] ?? { A: first.skill }]));

const viewer = (page) => {
  const sides = Object.keys(pages[page]).sort();
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${page}</title>
<style>
  body{margin:0;height:100dvh;display:flex;flex-direction:column;background:#777;font:500 14px system-ui}
  nav{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 24px;padding:8px;background:#222}
  nav div{display:flex;gap:4px}
  button,a{font:inherit;box-sizing:border-box;min-width:44px;min-height:36px;padding:0 14px;border:0;border-radius:6px;background:#444;color:#fff;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}
  [aria-pressed=true],[aria-current]{background:#fff;color:#000}
  main{flex:1;position:relative}
  iframe{position:absolute;inset:0;margin:auto;width:100%;height:100%;border:0;background:#fff}
  .phone iframe{width:min(390px,100%)}
  iframe:not(.on){visibility:hidden}
</style>
<nav>
  <div>${Object.keys(pages).map((name) => `<a href="/${name}"${name === page ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</div>
  ${sides.length > 1 ? `<div>${sides.map((side) => `<button data-side="${side}">${side}</button>`).join("")}</div>` : ""}
  <div><button data-size="desktop">Desktop</button><button data-size="phone">Phone</button></div>
  <div><button data-rating="love">Love</button><button data-rating="fine">Fine</button><button data-rating="hate">Hate</button></div>
</nav>
<main>${sides.map((side) => `<iframe title="${side}" src="/${page}/${side}/"></iframe>`).join("")}</main>
<script>
  const given = ${JSON.stringify(ratings[page] ?? {})};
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
    press("rating", given[side]);
  }
  function size(value) { document.querySelector("main").className = value; press("size", value); }
  async function rate(value) {
    const response = await fetch("/${page}/" + side + "/rating", { method: "PUT", body: value });
    if (!response.ok) return alert("The rating wasn't saved");
    given[side] = value;
    press("rating", value);
  }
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
  document.querySelector("nav").addEventListener("click", ({ target: { dataset } }) => { if (dataset.side) show(dataset.side); if (dataset.size) size(dataset.size); if (dataset.rating) rate(dataset.rating); });
  show("A"); size("desktop");
</script></html>`;
};

async function saveRating(request, response, page, side) {
  let rating = "";
  for await (const chunk of request) rating = (rating + chunk).slice(0, 10);
  if (!["love", "fine", "hate"].includes(rating)) return response.writeHead(400).end("Not a rating");
  ratings[page] = { ...ratings[page], [side]: rating };
  await writeFile(ratingsFile, JSON.stringify(ratings, null, 2));
  response.writeHead(204).end();
}

createServer(async (request, response) => {
  const [, page, side, ...rest] = decodeURIComponent(new URL(request.url, "http://x").pathname).split("/");
  if (!page) return response.writeHead(302, { location: `/${Object.keys(pages)[0]}` }).end();
  if (!Object.hasOwn(pages, page)) return response.writeHead(404).end("No such page");
  if (!side) return response.writeHead(200, { "content-type": types[".html"] }).end(viewer(page));
  const build = builds.find(({ brief, run, skill, ok }) => ok && `${brief}-${run}` === page && skill === pages[page][side]);
  if (!build) return response.writeHead(404).end("No such side");
  if (request.method === "PUT" && rest.join("/") === "rating") return saveRating(request, response, page, side);
  const dist = path.resolve(runDirectory, build.id, "dist");
  const file = path.resolve(dist, rest.join("/") || "index.html");
  if (!file.startsWith(dist + path.sep) || !existsSync(file)) return response.writeHead(404).end("Not found");
  const extension = path.extname(file);
  let body = await readFile(file);
  // Builds expect to sit at the root of a site.
  if ([".html", ".js", ".css"].includes(extension)) body = body.toString().replaceAll("/assets/", `/${page}/${side}/assets/`);
  response.writeHead(200, { "content-type": types[extension] ?? "application/octet-stream", "cache-control": "no-store" }).end(body);
}).listen(Number(port), host, () => console.log(`http://${host}:${port}`));
