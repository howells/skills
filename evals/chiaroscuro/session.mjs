// Runs one fresh headless Claude session in its own copy of the starter app.
import { execFile, execFileSync, spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const TIME_LIMIT = 45 * 60_000;
export const NO_SKILL = "none";

// The last commit that changed the skill, so unrelated commits don't look like a new version.
export const resolveVersion = (version) => (version === NO_SKILL ? NO_SKILL : execFileSync("git", ["-C", repo, "log", "-1", "--format=%h", version, "--", "chiaroscuro"], { encoding: "utf8" }).trim());

export const newRunDirectory = async (out) => {
  const directory = path.join(out, new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-"));
  await mkdir(directory, { recursive: true });
  return directory;
};

export async function inParallel(limit, items, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: limit }, async () => {
    while (queue.length > 0) await work(queue.shift());
  }));
}

const freePort = () => new Promise((resolve, reject) => {
  const server = createServer().once("error", reject).listen(0, "127.0.0.1", () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});

// Leaves the parent session's own variables out, so each build is a fresh session.
const environment = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^(CLAUDECODE$|CLAUDE_)/.test(key)));

// The starter has a style of its own, which a build has to keep. A new product starts without one, so the build has to find it.
async function removeStyle(directory) {
  await rm(path.join(directory, "src/components"), { recursive: true });
  await writeFile(path.join(directory, "src/index.css"), '@import "tailwindcss";\n');
  const notes = path.join(directory, "CLAUDE.md");
  await writeFile(notes, (await readFile(notes, "utf8")).replace(" Tokens are in `src/index.css`, shared components in `src/components`.", " It is a new product with no design yet."));
  execFileSync("pnpm", ["remove", "--ignore-workspace", "@fontsource-variable/figtree"], { cwd: directory, stdio: "ignore" });
}

// A copy of the starter with the given files over its src, committed, and the pinned skill if there is one.
export async function prepare(directory, source, skill, { newProduct = false } = {}) {
  await cp(path.join(here, "starter"), directory, { recursive: true, filter: (file) => !/\/(node_modules|dist)$/.test(file) });
  if (newProduct) await removeStyle(directory);
  await cp(source, path.join(directory, "src"), { recursive: true });
  const config = path.join(directory, "vite.config.ts");
  await writeFile(config, (await readFile(config, "utf8")).replace("port: 5173", `port: ${await freePort()}`));
  if (skill !== NO_SKILL) {
    const skills = path.join(directory, ".claude", "skills");
    await mkdir(skills, { recursive: true });
    execFileSync("tar", ["x", "-C", skills], { input: execFileSync("git", ["-C", repo, "archive", skill, "chiaroscuro"]) });
  }
  execFileSync("pnpm", ["install", "--frozen-lockfile", "--ignore-workspace"], { cwd: directory, stdio: "ignore" });
  execFileSync("git", ["init", "-q"], { cwd: directory });
  execFileSync("git", ["add", "-A"], { cwd: directory });
  execFileSync("git", ["-c", "user.name=eval", "-c", "user.email=eval@example.com", "commit", "-qm", "Start"], { cwd: directory });
  return directory;
}

export function ask(directory, prompt, model) {
  return new Promise((resolve, reject) => {
    const child = spawn("claude", [
      "-p", prompt,
      "--model", model,
      "--setting-sources", "project",
      "--strict-mcp-config", "--mcp-config", path.join(here, "galleries.json"),
      "--permission-mode", "acceptEdits",
      "--allowedTools", "Bash", "Read", "Edit", "Write", "Glob", "Grep", "WebFetch", "WebSearch", "mcp__mobbin__search_screens", "mcp__mobbin__search_sections", "mcp__siteinspire",
      "--disallowedTools", "Skill", "Agent", "Workflow", "Artifact", "AskUserQuestion",
      "--output-format", "stream-json", "--verbose",
    ], { cwd: directory, env: environment, detached: true, stdio: ["ignore", "pipe", "pipe"] });
    const log = createWriteStream(path.join(directory, "transcript.jsonl"));
    let tail = "";
    child.stdout.on("data", (chunk) => { log.write(chunk); tail = (tail + chunk).slice(-200_000); });
    child.stderr.pipe(process.stderr);
    const timer = setTimeout(() => process.kill(-child.pid, "SIGTERM"), TIME_LIMIT);
    child.once("error", reject);
    child.once("close", (code) => {
      clearTimeout(timer);
      log.end();
      const last = tail.trim().split("\n").at(-1);
      if (code !== 0 || !last?.includes('"type":"result"')) return reject(new Error(`claude exited ${code} without a result`));
      resolve(JSON.parse(last));
    });
  });
}

// Waits its turn in the machine's queue for production builds.
export const buildApp = (directory) => promisify(execFile)("heavy", ["pnpm", "build"], { cwd: directory });

// A build can leave its own dev server behind. Stop processes working inside its directory, and nothing else.
export function stopLeftovers(directory) {
  let listing;
  try {
    listing = execFileSync("lsof", ["-a", "-d", "cwd", "-c", "node", "-Fpn"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch (error) {
    listing = error.stdout ?? "";
  }
  let pid;
  for (const line of listing.split("\n")) {
    if (line.startsWith("p")) pid = Number(line.slice(1));
    if (line.startsWith("n") && (line.slice(1) === directory || line.slice(1).startsWith(`${directory}/`))) process.kill(pid, "SIGTERM");
  }
}
