# Browser session

## Fallback order

Use the browser or tab the user names, and any browser rules the host sets. Otherwise take the first available:

| Option | Notes |
| --- | --- |
| `browse` (MCP tools or CLI) | The user's own browser: signed-in, bot-protected and localhost pages render as the user sees them, and the user can watch. |
| Playwright script | Test suites, many pages at once, or a clean signed-out profile. |
| Codex Browser plugin or in-app browser | Good for localhost, file URLs and current-tab testing. |
| Claude desktop in-app browser | When it supports navigation, interaction and screenshots. |
| Chrome MCP | Claude Code CLI with a real Chrome connection. |
| agent-browser | When installed and the host permits it. |
| Computer use driving a visible browser | Pixels only: console, network, DOM and accessibility checks are not run. |
| None | Static inspection, labelled not browser-verified. |

If the host loads tools lazily, search for browser tools before going static.

## `browse`

Load the `browse` skill first; it covers tabs, tools and handoffs.

- Open your own tab and close it when done. Leave the user's tabs alone unless they point you at one.
- Screenshot only when layout is the question.
- Restore the viewport after resizing: the tab sits in the user's own window.

## Dev server

- Resolve the URL from the root `package.json` (follow `scripts.dev` into a workspace if it delegates), URL and port keys in `.env*`, and framework config. Prefer the URL the server prints over a framework default.
- Start one only when the command is clearly local. Ask before `dev:all`, multi-service scripts or anything production-backed.
- A listening port may belong to a peer or another checkout. Confirm the loaded app is the target; start your own on a free port rather than stopping theirs.
- Stop only a server you started, once it is no longer needed. Never kill a process because it holds a port.
