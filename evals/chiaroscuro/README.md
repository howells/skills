# Chiaroscuro evals

Builds screens with `chiaroscuro` to see whether they are any good, or with two versions of it, or with and without it, to see which is better.

```sh
pnpm install
node run.mjs main --briefs landing,article,dashboard # one version, to rate love, fine or hate
node run.mjs main~1 main                          # every brief, both versions, paired up blind
node run.mjs main~1 main --briefs signup --runs 2 # one brief, built twice per version
node run.mjs none main --reuse <run directory>    # against no skill, reusing builds already made
node measure.mjs <run directory>                  # measure again without rebuilding
node view.mjs <run directory>                     # open and rate the real pages, full size
node craft.mjs <run directory>                    # colour, type, layout, forms, keyboard, motion and code
node critique.mjs none main --runs 2             # critiques of screens with faults planted in them
node rules.mjs                                    # how much of the skill is tested
node --test                                       # check the scripts and the rule list
```

Each build is a fresh headless Claude session that sees only the pinned skill: no global instructions or other skills, including the ones built into Claude Code. It can use the web and, when Claude Code on this machine is signed in to them, siteinspire and Mobbin, so it can look at real designs. It uses your Claude plan. Results go to `/Volumes/Scratch/tmp/skills-eval/<time>/`, never into the repo:

- `<brief>-<run>-desktop.png` and `<brief>-<run>-phone.png`: the two versions side by side in random order. Pick before opening anything else.
- `key.json`: which side was which. A brief with dark mode also gets `-desktop-dark.png` and `-phone-dark.png`.
- `craft-summary.json`: from `craft.mjs`, how many builds of each version broke each rule that isn't about wording. What it found is in `<build>/craft.json`.
- `ratings.json`: the love, fine or hate given to each page in `view.mjs`. A win over the other version only means less bad, so rate the pages too.
- `summary.json`: the counts for each build. Full lists, such as every supporting line, are in `<build>/measurements.json`.

Builds run with nobody to answer, so the skill chooses between its three openings itself. To choose yourself, stop it there with `--add "Stop at the three openings."`.

One run per version is a hint, not a result: the same skill gives different screens each time.

To add a brief, make `briefs/<name>/` with the files that go into the starter's `src/` and a `brief.json`: the request, a piece of text that belongs to the main content, long names in the data that shouldn't count as writing, and `mustShow`, the things a person would get stuck without. Add `"colorSchemes": ["light", "dark"]` when the screen has both, and `"newProduct": true` when the build has to find the look: it starts with no colours, fonts or components, where the others inherit the starter's and are asked to keep them. Never mention the skill's rules in the request.

`critique.mjs` asks for a critique of each screen in `critiques/`. Its `critique.json` lists the faults planted there and which are serious; `appointment` has none, to see what gets invented. Replies go to `critiques/<time>/replies/` on Scratch, named so you can mark them against that list before opening `run.json` to see which version wrote each one.

Photos in the briefs are from Unsplash: Danka & Peter (walker), Luba Ertel (green ridge), Michał Parzuchowski (high peaks), Orlova Maria (larch path), Vito Natale (line) and Tim Umphreys (viaduct).

`rules.tsv` lists every rule in the skill: how it can be tested (`page` for the rendered page, `source` for the code, `use` for driving the screen, `judge` for a person or model looking, `log` for the session), whether it is tested, and whether any brief uses it. When you add, reword or remove a rule, change its row too; `node --test` fails until they match.
