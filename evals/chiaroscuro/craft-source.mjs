// The rules in chiaroscuro that show in the code: Tailwind, colour tokens, layout and motion.
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const git = promisify(execFile);

const SPACE = "(?:p|m|gap|space|w|h|size|min-w|min-h|max-w|max-h|inset|top|start|end|bottom|basis)";
const PALETTE = "(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)";

// Each pattern sees one class name with its variants removed.
const CLASS_CHECKS = {
  "tailwind: pixel values off the spacing scale": new RegExp(`^-?${SPACE}[xytrblse]?-\\[[\\d.]+(?:px|rem)\\]$`),
  "tailwind: one-off text sizes": /^text-\[[\d.]+(?:px|rem|em)\]$/,
  "tailwind: v3 names": /^(?:bg-gradient-|flex-shrink|flex-grow)/,
  "tailwind: named line heights": /^leading-(?:none|tight|snug|normal|relaxed|loose)$/,
  "tailwind: margins where gap belongs": /^space-[xy]-/,
  "layout: one-off z-index": /^z-\[/,
  "layout: left and right that won't mirror": /^-?(?:ml|mr|pl|pr|left|right|border-l|border-r|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|scroll-ml|scroll-mr)-|^text-(?:left|right)$/,
  "layout: screen units": /^(?:min-|max-)?(?:h|w)-screen$/,
  "layout: visual order differs from the page order": /^(?:flex-(?:row|col)-reverse|-?order-(?:\d|first|last|\[))/,
  "color: raw palette colours instead of tokens": new RegExp(`^(?:bg|text|border|ring|inset-ring|outline|fill|stroke|divide|from|to|via|shadow|accent)-(?:${PALETTE}-\\d+|\\[(?:#|rgb|hsl|oklch))`),
  "motion: transition-all": /^transition-all$/,
  "motion: slower than 300ms": /^duration-(?:\[?(?:3[1-9]\d|[4-9]\d\d|\d{4,}))/,
  "motion: grows from nothing": /^scale-0$/,
  "motion: starts slowly": /^ease-in$/,
  "motion: animates size or position instead of transform": /^transition-\[[^\]]*\b(?:height|width|top|left|right|bottom|margin|padding|max-height)\b/,
};

const withoutVariants = (name) => name.replace(/^(?:[\w-]*(?:\[[^\]]*\]|\([^)]*\))?[\w/-]*:)+/, "").replace(/^!|!$/g, "");

export function checkSource(code, css) {
  const faults = {};
  const add = (check, what) => (faults[check] ??= []).push(what);
  for (const [, , string] of code.matchAll(/(["'`])((?:(?!\1)[\s\S])*?)\1/g)) {
    const names = string.split(/\s+/).filter(Boolean);
    for (const name of names) {
      for (const [check, pattern] of Object.entries(CLASS_CHECKS)) if (pattern.test(withoutVariants(name))) add(check, name);
    }
    for (const name of names) {
      const height = name.match(/^h-(\S+)$/)?.[1];
      if (height && names.includes(`w-${height}`)) add("tailwind: matching h and w instead of size", `h-${height} w-${height}`);
    }
  }
  for (const [match] of code.matchAll(/<(?:div|span|li|tr|td|p|section|article)\b(?:[^<>]|=>)*?\bonClick=/g)) add("interaction: clicks on something that isn't a control", match.slice(0, 40).replace(/\s+/g, " "));
  for (const [match] of code.matchAll(/["'`(\s](#[\da-f]{6}|#[\da-f]{3})\b/gi)) add("color: raw palette colours instead of tokens", match.trim());
  for (const [match] of css.matchAll(/transition:\s*all[^;]*/g)) add("motion: transition-all", match);
  if (/\b(?:animate-(?!none)|transition-(?:transform|\[[^\]]*(?:transform|translate|scale))|slide-|@keyframes|<motion\.|animate\()/.test(code + css) && !/motion-safe|motion-reduce|prefers-reduced-motion|[rR]educedMotion/.test(code + css)) add("motion: ignores the reduced motion setting", "no reduced motion rule");
  if (!/::selection|selection:/.test(css + code)) add("type: selection colour not set", "no ::selection");
  return faults;
}

// Only what the build wrote: lines it added to the starter.
export async function checkBuildSource(directory) {
  const added = async (...paths) => {
    const { stdout } = await git("git", ["-C", directory, "diff", "-U0", "HEAD", "--", ...paths], { maxBuffer: 1e8 });
    return stdout.split("\n").filter((line) => line.startsWith("+") && !line.startsWith("+++")).map((line) => line.slice(1)).join("\n");
  };
  const { stdout } = await git("git", ["-C", directory, "ls-files", "--others", "--exclude-standard", "src"]);
  const untracked = stdout.split("\n").filter(Boolean);
  const read = async (extension) => (await Promise.all(untracked.filter((name) => name.endsWith(extension)).map((name) => readFile(path.join(directory, name), "utf8")))).join("\n");
  const code = `${await added("src/*.tsx", "src/*.ts")}\n${await read(".tsx")}`;
  const css = `${await added("src/*.css")}\n${await read(".css")}`;
  return checkSource(code, css);
}
