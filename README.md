# Howells Skills

Reusable agent skills for Codex and other `skills.sh`-compatible coding agents.

## Install

List the skills in this collection:

```bash
npx skills@latest add howells/skills --list
```

Install interactively:

```bash
npx skills@latest add howells/skills
```

Install all skills globally for Codex:

```bash
npx skills@latest add howells/skills --skill '*' --agent codex --global
```

Use `--copy` if you want independent files rather than symlinks. Restart your agent after installing new skills.

### Claude Code plugin

This repo is also a Claude Code plugin marketplace. Add it, then install every skill as one plugin:

```bash
claude plugin marketplace add howells/skills
```

```bash
claude plugin install howells-skills@howells
```

The marketplace also carries the `fiction` plugin. Don't install the plugin alongside a `skills.sh` install of the same skills, or each skill loads twice.

## Skills

The integration skills (`browse`, `gog` and `research`) use tools, accounts and credentials configured by the installing user. They include no account inventory or private repository dependency. Installing a skill does not provision access. The other skills may require their named applications or CLIs, as documented inside each skill.

### `armature`

Turn a web app that scrolls like a document into an app shell with fixed chrome and panes that scroll on their own. Use when headers, toolbars or filters scroll out of view. Not for visual polish (`chiaroscuro`) or small-screen layout (`reflow`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill armature --agent codex --global
```

### `ask-howells`

Route a situation to the skills in this collection and the command to type. Not for doing the work.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill ask-howells --agent codex --global
```

### `blender`

Inspect, edit and render Blender scenes and films through the Blender MCP or headless CLI. Not for Remotion films (`rostrum`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill blender --agent codex --global
```

### `browse`

Drive the user's real Chromium browser (logins, tabs, extensions) via the browse MCP: logged-in/JS sites, forms, screenshots, recordings, HAR capture, and 2FA/payment handoffs. Not for QA (`fieldtest`) or native Mac apps (`computer-use`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill browse --agent codex --global
```

### `chiaroscuro`

Design, build, polish or critique web UI in Tailwind v4. Use when an interface should look gorgeous, looks generic or unfinished, or feels off. Not for design options (`maquette`), app shells (`armature`), screen sizes (`reflow`), Paper (`paste-up`) or QA (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill chiaroscuro --agent codex --global
```

### `climb`

Hill-climb an artefact across blind rounds with complementary craft and taste models until both clear a shared bar. Not for one-shot critique (`review`) or live tuning knobs (`dial`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill climb --agent codex --global
```

### `componentize`

Consolidate duplicated UI into shared components, split god files or extract packages. Not for redesign (`chiaroscuro`), typography (`typecase`), structural review (`fettle`) or behaviour-preserving cleanup (`unslop`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill componentize --agent codex --global
```

### `computer-use`

Control Mac apps, including signed-in Chrome, with native Computer Use or a headless Codex runner. Not for browser-only QA (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill computer-use --agent codex --global
```

### `deslop`

Rewrite prose that reads as machine-written or inflated: vague attribution, staged contrasts, crutch phrases, fake citations, chatbot artefacts. Use for drafts, docs, posts and PR text. Not for interface strings (`signage`) or code (`unslop`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill deslop --agent codex --global
```

### `dial`

Build a dev-only /lab tool with live controls and JSON export to tune visuals, motion or a vibe. Not for UI options (`maquette`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill dial --agent codex --global
```

### `failfast`

Remove fallbacks and swallowed errors that hide failures, and test-only code or mocks in production. Use when a failure is hidden, tests assert on mocks or a test needs production hooks. Not for test-first work (`tdd`), behaviour-preserving cleanup (`unslop`) or required compatibility.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill failfast --agent codex --global
```

### `fieldtest`

QA a running web app in a real browser and report evidence-backed findings. Use for dogfooding, localhost review, console and accessibility checks, persona walkthroughs, or trying to break it. Not for building UI (`chiaroscuro`) or fixing layout (`reflow`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill fieldtest --agent codex --global
```

### `gog`

Work in Gmail, Calendar, Drive, Docs and Sheets through the authenticated gog CLI instead of Google connectors.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill gog --agent codex --global
```

### `launch`

Pre-launch web-app sweep across nine lanes: fixes mechanical blockers and gives a Ship verdict. Not for QA (`fieldtest`) or redesign.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill launch --agent codex --global
```


### `maquette`

Explore design options for a page, component or region as live variants in the running app, then keep one and delete the rest. Use when asked for options, alternatives or directions. Not for one settled direction (`chiaroscuro`) or Paper (`paste-up`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill maquette --agent codex --global
```

### `marginalia`

Add short JSDoc where IDE hovers or generated API docs need a contract the types don't show. Use for JS/TS exports, components, hooks and packages about to publish. Not for deleting restating comments (`unslop`) or README prose.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill marginalia --agent codex --global
```

### `mastraudit`

Mastra mistakes that typecheck and fail at runtime, in agents, tools, workflows, storage, Studio and MCP Apps. Use when writing, debugging or auditing Mastra code.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill mastraudit --agent codex --global
```

### `memento`

Say where this task stands from live state: the ask, done, left, branch, uncommitted files and any drift. Use on returning to a long session. Not for many sessions (`muster`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill memento --agent codex --global
```

### `muster`

Catch up on work across concurrent or older sessions: what's in flight, who owns it, what was decided, and a handoff when asked. Not for this task's status (`memento`) or git conflicts and cleanup (`salvage`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill muster --agent codex --global
```


### `nomen`

Generate, critique and check names for products, packages, CLIs, apps or features, with domain, registry, GitHub, App Store and web conflict checks. Use when one of these needs a name or a rename. Not for interface labels (`signage`) or legal clearance.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill nomen --agent codex --global
```

### `paste-up`

Build a mockup in Paper (app.paper.design) from a spec, or audit and repair a Paper file: tokens, fonts, artboards, crops, labels. Not for coded UI (`chiaroscuro`) or browser QA (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill paste-up --agent codex --global
```


### `product-description`

Document a product's user-visible behaviour feature by feature from code, tests and the running product, then triage suspected defects. Not for marketing copy, READMEs, single-feature specs or browser QA alone (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill product-description --agent codex --global
```

### `rebalance`

Reprioritize a project's backlog around a goal or deadline, and flag goal work too thin to build. Not for doing the work.

```bash
npx skills@latest add howells/skills --skill rebalance --agent codex --global
```

### `reel`

Package UI and motion work as short, looping clips for X, launch posts and changelogs, composing `browse`, `rostrum` and `zoetrope`.

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill reel --agent codex --global
```

### `reflow`

Make a web app responsive and at home on mobile: layouts on small laptops, tablets and phones, overflow, touch targets, safe areas, input zoom, tap and hover on a phone, Safari bar color, PWA install. Not for app shells (`armature`), motion (`zoetrope`) or QA reports (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill reflow --agent codex --global
```

### `research`

Research a question from primary sources and earlier notes and hand back one cited answer. Use to research, compare options, check docs or API facts, enrich records, or as a research sub-agent. Not for searching this codebase or browser QA (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill research --agent codex --global
```

### `review`

Verify review feedback before acting on it. Use when PR bot comments arrive, reviewer findings are pasted, or an independent opinion is wanted from fable, sol, muse, opus or astra. Not for reviewing a diff from scratch (`code-review`) or codebase health (`fettle`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill review --agent codex --global
```

Feedback that arrives from a bot, PR or agent loads it implicitly. To ask for an independent opinion, name the model or let the skill choose one: `$review fable <question>`, `$review sol <question>`, `$review muse <question>` (or `wonder`), `$review opus <question>`, or `$review astra <question>`. In Claude Code use `/review` with the same arguments.

### `rostrum`

Make product films in Remotion, from storyboard to a cut that plays on a phone. Use for a product video, a new cut of one, or sound for it. Not for web animation (`zoetrope`) or on-screen words alone (`signage`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill rostrum --agent codex --global
```

### `salvage`

Resolve git conflicts from a merge, rebase, cherry-pick, revert or stash, even mid-task. Rescue work stranded in detached HEADs, worktrees, unpushed branches and stashes; delete only what's proven merged and pushed. Not for status recovery (`muster`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill salvage --agent codex --global
```

### `signage`

Rewrite interface strings into the words the audience already uses: labels, buttons, headings, errors, empty states, generated text, film captions. Use when UI copy reads as jargon or machine-made. Not for prose (`deslop`) or product names (`nomen`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill signage --agent codex --global
```

### `fettle`

Strict structural review of a diff or whole codebase: finds restructurings that delete complexity, and real security, performance or data risks. Reports, then fixes what you pick. Not for diff tidy-ups (`unslop`), fallback removal (`failfast`), UI consolidation (`componentize`) or browser QA (`fieldtest`).

```bash
npx skills@latest add howells/skills --skill fettle --agent codex --global
```

Use `fettle` for selected changes or `fettle whole codebase` for the repository; add `in <path>` to narrow either scope. Add a focus such as `security` or `state machines`, or `with scores` for a scorecard. The report ends with numbered clusters; reply `fix all` or `fix 1 3` and it fixes them without re-planning. Ask for `Linear items` instead if you want them tracked.

Claude Code's bundled `/simplify` edits a diff for reuse and efficiency; `fettle` reports structural findings and fixes the ones you pick.

### `typecase`

Replace scattered Tailwind font utilities with a few named type roles and a scanner that holds them, and choose the faces. Use when text sizes have multiplied or a type ramp needs designing. Not for visual direction (`chiaroscuro`) or wording (`signage`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill typecase --agent codex --global
```

### `unslop`

Strip machine-written tells from a diff without changing behaviour: narrating comments, one-caller wrappers, impossible guards, decorative logs, leftover scaffolding. Not for structural review (`fettle`), fallback removal (`failfast`) or prose (`deslop`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill unslop --agent codex --global
```


### `zoetrope`

Build, review, suggest or cut web animation and drag gestures, and fix dropped frames. Use when motion feels slow, off, overdone or janky. Not for static polish (`chiaroscuro`), films (`rostrum`) or QA (`fieldtest`).

Install globally for Codex:

```bash
npx skills@latest add howells/skills --skill zoetrope --agent codex --global
```

## Removed

`npx skills` copies files and does not track deletions, so a skill removed here stays on disk wherever it was installed. Uninstall the stale copy by hand: `rm -rf ~/.agents/skills/<name> ~/.claude/skills/<name> ~/.codex/skills/<name>`.

Removed on 2026-09-02. Not one had been invoked, in either Claude Code or Codex, in the whole time since it was added:

| Skill | Added | Where its work went |
| --- | --- | --- |
| `aperture` | 2026-05-21 | `componentize`, as the standalone-package scope |
| `heathen` | 2026-05-21 | `componentize`, as the god-file scope, with its scanner |
| `fenceline` | 2026-05-21 | Nothing; import-boundary work has no host |
| `foundry` | 2026-05-21 | Nothing; its shared references live on in `chiaroscuro` |
| `polyplugin` | 2026-05-22 | Nothing |
| `inquest` | 2026-08-20 | Nothing; `muster` covers rebuilding context |

Merged on 2026-09-06:

| Skill | Where its work went |
| --- | --- |
| `survey` | `fettle`, for diff or whole-codebase reviews with optional scoring. Update Fettle, then run `npx skills@latest remove survey --global --yes`. Also remove project-local copies where present. |

Removed on 2026-10-08:

| Skill | Where its work went |
| --- | --- |
| `foreman` | Nothing. It existed to keep the expensive model planning while cheaper subagents wrote the code; that cost pressure has gone. |

Moved or removed on 2026-09-24:

| Skill | New home |
| --- | --- |
| `howells-lint` | The `howells/lint` repo, versioned with the preset it sets up. Install with `npx skills@latest add howells/lint --skill howells-lint --global`, then remove the old copy as above. |
| `linear` | The `howells/linearcli` repo, beside the CLI it now prefers for everyday issue work. Install with `npx skills@latest add howells/linearcli --skill linear --global`. |
| `starling` | The `howells/starlingcli` repo, rewritten to drive `starlingcli`. Install with `npx skills@latest add howells/starlingcli --skill starling --global`. |
| `xero` | Removed. It named no real tool; recreate it beside a Xero CLI if one is built. |

Consolidated on 2026-10-13:

| Skill | Where its work went |
| --- | --- |
| `astra-review` | `review astra`; the unified skill also accepts `sol`. |
| `fable-review` | `review fable`; the unified skill also accepts `opus` and `muse` (`wonder`). |
| `glm-review` | Removed; GLM is no longer a review lane. |

Install `review`, then remove the three stale copies from local and global install locations as described above.

Merged on 2026-11-05:

| Skill | Where its work went |
| --- | --- |
| `web-research` | `research`, which reaches the web through Fieldwork instead of its own Exa and Tavily scripts. |
| `selvedge` | `reflow`, which covers the color behind Safari's bars along with the rest of phone-browser behavior. |
| `fail-fast` | `failfast`, renamed, with test-only code and mock rules added. |
| `simplify` | `fettle`, renamed so Claude Code's bundled `/simplify` no longer shadows it. |
| `next` | Removed; deliver tracked work with `implement` from `mattpocock/skills`. |

Merged or removed on 2026-11-10:

| Skill | Where its work went |
| --- | --- |
| `handfeel` | `reflow`, which now covers phone-browser behavior as well as responsive layout. Update `reflow`, then run `npx skills@latest remove handfeel --global --yes`. |
| `plimsoll` | Removed; current models no longer need the process-weight brake. |
| `what` | Removed. |
