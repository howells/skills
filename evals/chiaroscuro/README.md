# Chiaroscuro evals

Builds the same screens with two versions of `chiaroscuro`, or with and without it, measures them and pairs them up blind.

```sh
pnpm install
node run.mjs main~1 main                          # every brief, both versions
node run.mjs main~1 main --briefs signup --runs 2 # one brief, built twice per version
node run.mjs none main --reuse <run directory>    # against no skill, reusing builds already made
node measure.mjs <run directory>                  # measure again without rebuilding
node view.mjs <run directory>                     # open a pair as the real pages, full size
node craft.mjs <run directory>                    # colour, type, layout, forms, keyboard, motion and code
node critique.mjs none main --runs 2             # critiques of screens with faults planted in them
node rules.mjs                                    # how much of the skill is tested
node --test                                       # check the scripts and the rule list
```

Each build is a fresh headless Claude session that sees only the pinned skill: no global instructions, other skills (including the ones built into Claude Code) or MCP servers. It uses your Claude plan. Results go to `/Volumes/Scratch/tmp/skills-eval/<time>/`, never into the repo:

- `<brief>-<run>-desktop.png` and `<brief>-<run>-phone.png`: the two versions side by side in random order. Pick before opening anything else.
- `key.json`: which side was which. A brief with dark mode also gets `-desktop-dark.png` and `-phone-dark.png`.
- `craft-summary.json`: from `craft.mjs`, how many builds of each version broke each rule that isn't about wording. What it found is in `<build>/craft.json`.
- `summary.json`: the counts for each build. Full lists, such as every supporting line, are in `<build>/measurements.json`.

One run per version is a hint, not a result: the same skill gives different screens each time.

To add a brief, make `briefs/<name>/` with the files that go into the starter's `src/` and a `brief.json`: the request, a piece of text that belongs to the main content, long names in the data that shouldn't count as writing, and `mustShow`, the things a person would get stuck without. Add `"colorSchemes": ["light", "dark"]` when the screen has both. Never mention the skill's rules in the request.

`critique.mjs` asks for a critique of each screen in `critiques/`. Its `critique.json` lists the faults planted there and which are serious; `appointment` has none, to see what gets invented. Replies go to `critiques/<time>/replies/` on Scratch, named so you can mark them against that list before opening `run.json` to see which version wrote each one.

Photos in the briefs are from Unsplash: Danka & Peter (walker), Aleksandra Boguslawska (green ridge, high peaks), Orlova Maria (larch path), Kholodnitskiy Maksim (line) and Tiago Gerken (viaduct).

`rules.tsv` lists every rule in the skill: how it can be tested (`page` for the rendered page, `source` for the code, `use` for driving the screen, `judge` for a person or model looking, `log` for the session), whether it is tested, and whether any brief uses it. When you add, reword or remove a rule, change its row too; `node --test` fails until they match.
