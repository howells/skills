# Dispatching a partner

Take the first route that matches the host and requested model family. Resolve exact model IDs and required permissions before editing. Never substitute another model family silently.

## 1. Native same-provider subagent

When the requested pass uses the driver's own provider and model family (for example, a taste-led driver running a fresh blind taste pass) and the host's native subagent starts without this conversation's history, use the native subagent.

## 2. T3 Code (`delegate_task`)

Preferred for cross-provider passes and isolated code builds. Give the user each returned thread link verbatim in the final report.

1. **Discover models once** via `orchestrator_capabilities` before the first dispatch. Match the requested or complementary `providerInstanceId`, exact `model` and the model's high reasoning option from the catalogue (`effort`, `reasoningEffort`, `thought_level`, etc.).
2. **Pick role and isolation by pass type:**
   - **Blind taste pass:** `role: "design"`, read-only. Include `Read-only pass. Do not edit files or run state-changing commands.` in the brief and report the actual isolation.
   - **Blind craft verification:** `role: "review"`, read-only (inspects diffs, logs and rendered files; deterministic tests run in the writable checkout).
   - **Build pass** (delegating implementation to craft): `role: "implementation"`. Use the project checkout unless another writer needs the same files concurrently. For overlapping edits, use `isolation: "worktree"` and make sure the partner can reach the champion commit. For stills or video, pass exact versioned output paths.
3. **Use a fresh `clientRequestId` every round.** Never open a top-level thread for a partner pass, and never send follow-ups to a previous `childThreadId`.
4. **Wait for completion.** Keep the `taskId` and follow the returned `next` guidance without polling; cancel with `task_cancel` if abandoned or past 30 minutes.
5. **Verify completion.** Count a pass only when it finishes cleanly with a non-empty answer from the target model. Report auth, quota, billing or unavailable-model failures and stop.

## 3. Standalone CLI fallback (judge-only, outside T3 Code)

Use only when T3 Code and native subagents are unavailable. If the requested provider has no standalone CLI route (only a T3 host provider), report it as unavailable rather than substituting. Build argv as a list, pass the brief on stdin (closing stdin to EOF), keep temporary outputs outside the repo, cap at 30 minutes via Python `subprocess.Popen(..., start_new_session=True)` with `communicate(timeout=1800)` and `os.killpg` (macOS has no GNU `timeout`), and check `--help` if flags change:

- **`claude` CLI:**
  ```bash
  claude -p --model "$MODEL" --effort high --permission-mode plan \
    --tools "Read,Glob,Grep" --strict-mcp-config --mcp-config '{"mcpServers":{}}' \
    --no-session-persistence --output-format json
  ```
  Add `--add-dir` for captures outside the repo; never pass the brief as a positional argument after `--tools`. Require exit 0, `is_error: false`, a non-empty `result` and a `modelUsage` key in the requested family.

- **`codex` CLI:**
  ```bash
  codex exec --ignore-user-config --ephemeral --cd "$REPO" \
    --sandbox read-only --model "$MODEL" -c 'model_reasoning_effort="high"' \
    --json --output-last-message "$OUT" -
  ```
  The read-only sandbox blocks writes and network, so pass captured evidence paths or summaries in the brief. Require exit 0, a non-empty `$OUT`, a parsed JSONL `turn.completed` event and no `turn.failed`. If a route omits served model identity, mark it unverified in the report.
