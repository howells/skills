# Chiaroscuro evals

Builds the same screens with two versions of `chiaroscuro`, measures them and pairs them up blind.

```sh
pnpm install
node run.mjs <old ref> <new ref>                  # every brief, both versions
node run.mjs main~1 main --briefs signup --runs 2 # one brief, built twice per version
node measure.mjs <run directory>                  # measure again without rebuilding
node --test                                       # check the measuring script
```

Each build is a fresh headless Claude session that sees only the pinned skill: no global instructions, other skills or MCP servers. It uses your Claude plan. Results go to `/Volumes/Scratch/tmp/skills-eval/<time>/`, never into the repo:

- `<brief>-<run>-desktop.png` and `<brief>-<run>-phone.png`: the two versions side by side in random order. Pick before opening anything else.
- `key.json`: which side was which.
- `summary.json`: the counts for each build. Full lists, such as every supporting line, are in `<build>/measurements.json`.

One run per version is a hint, not a result: the same skill gives different screens each time.

To add a brief, make `briefs/<name>/` with the files that go into the starter's `src/` and a `brief.json`: the request, a piece of text that belongs to the main content, long names in the data that shouldn't count as writing, and `mustShow`, the things a person would get stuck without. Never mention the skill's rules in the request.
