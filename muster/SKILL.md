---
name: muster
description: "Say where work stands: this task after a long session, or what's in flight across concurrent and older sessions, who owns it, what was decided, and a handoff when asked. Not for git conflicts and cleanup (`salvage`)."
---

# Muster

A roll-call of what is in flight right now, the state each thread is actually in, and the next move. Not a summary of what you did. For a forgotten project, recover its purpose, audience and intended outcome before the activity.

The expensive mistake is two agents on one branch, or resuming a thread another session already merged, reverted or abandoned. **Say who owns what, and stay out of a peer's tree.**

## This task only

When the question is where the current task stands, answer from what is true this minute (task list, working tree, what's running, the last few tool results) and stop as soon as you can. Skip the steps below. One screen, these lines and nothing else:

- **Ask.** What was asked for, in the user's words; if it was amended, the version in force.
- **Now.** What you're doing this minute. Three tries at the same failing command is "stuck"; a plan alone is "not started".
- **Done** / **Left.** Up to five each.
- **State.** Branch, uncommitted file count, anything running.
- **Next.** One concrete action.
- **Drift** or **Blocked**, only when true, and then first: "You asked for X; I'm doing Y, because Z."

## The record

No source is authoritative alone. Transcripts hold what was decided and why, and are history. A ticket is a claim. Only git, PRs and running sessions are current; peer sessions hold work that exists nowhere else yet.

## Steps

1. **Scope.** "Recent" defaults to seven days; the workspace defaults to the active one. Don't read another project's transcripts unasked, and don't quietly narrow "everything" to "the last few".
2. **Live sessions first.** Use the harness's session, task and agent tools. In Codex, the task list and this task's agent list are separate; neither is a census of the other. An unavailable API is not evidence that nobody is working; record it as a gap.
3. **History.** Prefer the harness's task-history tools, archived tasks included when in scope. Claude transcripts live under `~/.claude/projects/`, where `/Users/me/app` usually maps to `-Users-me-app`; check the directory exists. Codex keeps `sessions/` and `archived_sessions/` under its home; match the recorded workspace before reading. **Order by timestamp, never filename**: UUIDs aren't chronological. Search the topic first. Skip subagent history unless asked; "all transcripts" includes children. In T3 Code, read [references/t3-history.md](references/t3-history.md) first. For a named feature, file or bug, also search the tracker and repo history: current state, what was tried and didn't hold, what's still reported.
4. **Verify against live state.** Check every branch, PR and ticket the history surfaced with `git log`, `git status`, `gh pr view`. Ancestry proves an ordinary merge, but a negative ancestry or patch-id result can't disprove a squash merge: compare the merged PR's recorded head with the branch tip and inspect later commits separately. A pushed branch is a backup, not proof of integration; a done ticket proves only that someone said so.

## Output

Lead with where things stand; when it outgrows a screen, cut detail before threads.

- **Capsule.** Up to five bullets: what this work is and where it stands.
- **Threads.** One line each, with exactly one tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[owned by <session>]`, `[verified, uncommitted]`, `[reverted #N]`, `[blocked <on what>]`, `[planned, not started]`, `[completed <evidence>]`, `[unverified <why>]`. Never invent a status to fill the format.
- **Problems.** Up to five recurring ones, including anything shipped then reverted, so the next attempt starts where the last one failed.
- **Next move.** One action, not a menu.

Cite transcript findings by session ID and everything else by artefact: PR number, ticket ID, branch, permalink.

### Handoff

When asked for one, write it in chat: purpose and outcome, settled decisions and rejected approaches, live code and tracker state, then the next action. Separate proposals from decisions and done from intended. Don't write a handoff file.

If the next task depends on something that only exists in a temporary directory, commit it or say exactly where it is. Carry each unanswered question's exact text; a restart, timeout or unrelated message is not an answer.
