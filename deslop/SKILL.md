---
name: deslop
description: "Rewrite awkward, inflated or machine-written prose and interface copy. Use for drafts, docs, posts, PRs, product pages, decks, captions, labels, buttons, generated messages, errors and empty states. Check both prose and controls on mixed pages. Product naming goes to `nomen`."
---

# Deslop

Write the way the audience would say it. Read the actual draft or screen, including the words around the awkward line. Fix a single bad sentence when you find one. Leave natural writing alone.

## Choose by what the words do

Read each applicable file before editing, with a separate command for each. On a mixed page or deck, read both guides and review the copy in one pass. A homepage might have a headline and a paragraph to edit as prose, then a button, a form and a confirmation to check as interface copy.

- **Interface copy** includes labels, controls, screen headings, errors, empty states, generated strings, accessible names and short captions in decks or films. Read [Interface copy](references/interface-copy.md).
- **Prose** includes emails, articles, product descriptions, narration, docs, comments, docstrings and PR text. Read [Prose](references/prose.md).
  - For reports, READMEs, documentation and reference works, also read [Signs of AI writing](references/signs-of-ai-writing.md).
  - For essays, sales copy, posts, newsletters, announcements and PR descriptions, also read [Rhetorical tells](references/rhetorical-tells.md).
- Before judging invented people, places or companies in any format, read [Slop names](references/slop-names.md). Use `nomen` for a product or feature name.

## Shared rules

- Preserve the writer's voice, humour, bluntness and real doubts. A pattern can suggest an edit. It can't tell you who wrote the text.
- Keep the meaning. Never invent a fact, figure, example, name, source or product behaviour. Keep quotations verbatim. Flag a concern or offer a separately labelled paraphrase.
- Use the reader's vocabulary. Leave working titles, target years, codenames, team names and implementation details out unless the reader uses them. Keep a qualification that changes what someone can conclude or do.
- Name the person, action or result. `The dashboard answers the question of which invoices are overdue` → `The dashboard lists overdue invoices.` A heading over the list can just say `Overdue invoices`.
- Read the rewrite aloud and in place. Check neighbouring sentences, examples and controls for the same habit. A label can be clear on its own and wrong beside the action it triggers.

## Two-beat headlines

A two-beat headline sets two short sentences side by side and leaves the reader to supply the link: `Agents do the work. A person looks early.` The formal name is parataxis, or antithesis when the halves contrast. The rhythm makes any claim sound dramatic, so it quickly becomes a habit.

- Use at most one in a deck, page or document, and only where the contrast is the point. Count across the whole piece before finishing: titles, slide headlines, card headings, bold lead-ins and closing lines.
- Rewrite the others as one sentence. Add the missing link (`but`, `because`, `when`, `so`) or keep only the half that makes the point.
- `The check passed. The thing was wrong.` → `Checks passed work that was wrong`
- `Agents do the work. A person looks early.` → `Show a person the work early`
- Swapping the full stop for a colon, dash or semicolon keeps the same two beats.
- A two-line or two-colour headline invites the pattern. Run one sentence across both lines.

## Writing about software

**Software called `it` or `they`.** Rewrite these lines even when the subject is clear. Start with what someone can do or what happens. Watch for a switch from the software to its results. Repeating `the app` or a product name can sound just as odd.

- `Tell it where you're going. It gives you three routes. They come back fastest first.` → `Enter a destination to compare three routes, fastest first.`
- `They both let you edit offline.` → `You can edit offline in either app.`
- Name the software when the distinction matters, as in `The browser saves drafts automatically.` Keep automatic behaviour clear. `It saves your changes automatically` → `Changes are saved automatically.` A button saying `Save changes` would give the reader a task.
- Keep natural pronouns for people and things, as in `Ask if they need a copy` and `Choose a file and rename it.`

**Vague uses of `hold`, `holds`, `held` and `holding`.** In any register, say exactly what happens. Check the rewrite for the same habit.

- `This panel holds your recent files` → `Recent files` as a heading, or `The sidebar lists recent files` in prose.
- `A copy is held on the server for 30 days` → `The server keeps a copy for 30 days.`
- `Seat held for 10 minutes` → `Seat reserved for 10 minutes.`
- `The rule holds` → `The rule still applies.`
- Keep literal actions like `Hold Shift`, `Press and hold to record` and `She held the door open.`

## Output

For a review, report findings only. For an edit, update the requested files in place or return the revised text if pasted. In code, edit only user-facing text, comments, docstrings and documentation, plus tests that assert the wording. Leave behaviour unchanged.

Give one short account of the changes, quoting the relevant phrases. For a larger UI edit, give a before-and-after table with the check numbers. Mention any strings you couldn't see in place. Flag unresolved facts, citations or terms under `Residual risk` only when there are any.
