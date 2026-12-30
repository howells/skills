# Interface copy

A label should let someone act without stopping to decode it. Would the person doing the job use these words? If you have to explain a label, try the explanation. If a line adds nothing, try removing it.

## The tells

Use these numbers to identify patterns in UI findings.

**Vocabulary the audience does not have**

1. **Internal nouns on screen.** A domain term, table, service, architecture word or raw field key promoted to a label. `Entities` for customers, `Ingestion` for import, `Resolver` for search, `created_at` or `sku_status` printed as stored.
2. **The brief's words on the screen.** A job nicknamed `the gardener` in a spec becomes `The gardener tidied 12 notes` on screen. Say which notes changed and how. Check slide titles for project names and target years the audience won't recognise.
3. **Invented words for ordinary things.** If the industry has a word, use it, even when it is duller. Capitalising an ordinary noun into a house term is the same tell: `the Collective` for members, `Drops` for releases, `the Vault` for saved files.
4. **A verb nobody performs.** `Ingest`, `Surface`, `Reconcile`, `Materialise`, `Leverage`, `Unlock`. People add, save, send, check, open, compare, use.
5. **Abstraction as a label.** `Intelligence`, `Signal`, `Context`, `Governance`, `Journey` where a concrete noun names the thing; `Seamless` and `Frictionless` where nothing is named at all. Keep a term of art the audience already uses: provenance in archives, signal in audio tools.
6. **Naming the evidence instead of the fact.** `Vector-matched result` for `Closest match`. Where a market requires the derivation disclosed, put it in the value, not the label.

**Prose where a label belongs**

7. **A sentence doing a label's job.** `This page names three products` → `3 products`.
8. **Shouted declarations.** `THE TWO SOURCES DISAGREE`. Caps turn a status into a headline about the system's reasoning.
9. **Explanatory subtext under every element.** A caption explaining the thing above it admits the label failed. Fix the label and cut the caption; keep distinct help, consent, constraints and error recovery.
10. **Dimmed sentences standing in for UI.** A grey note is not a state, a control or an empty state.
11. **Scaffolding copy.** `Three ways forward:`, `Here's what we found:`, `Overview`, `Getting started` over content that is neither.
12. **Teaser headings.** A slide, section or story heading that withholds its point: `The setup`, `What happened`, `Mixed results`, `Comment in place`. State the point: `Sign-ups fell 20% after the price change`. A heading that needs the body to make sense has failed.

**Sentences no human would say**

13. **Template-assembled strings.** `A Running Shoe in Blue, for Road, feeling light, in a blue colourway, for Runners.` Every slot filled, no sentence, a fact said twice. Read a few actual examples before editing the template.
14. **Portentous compression.** `The engine reads every ledger through one governed layer, before the view settles.` Grammatical and unsayable. Clipped compression fails the same way: `Who reorders for this?`, `Shown to 30% buyers asked`. Write the full sentence a person would say, then shorten only what stays clear.
15. **Metaphor where a direct statement belongs.** `A dial worth turning` for `Sample size`, `Earns its keep` for `Still in use`. The figure displays the writer, makes the user decode it mid-task, and drags in connotations nobody chose. Wordplay and a knowing voice fail the same way. When a literal phrase exists, use it.
16. **Performed voice.** Copy straining to be warm, earnest or charming: `Speak your mind` for `Record`, `How are we doing?` as a section heading, a receipt that reads `Lovingly packed by: the team`. Be relaxed and plain; warmth comes from saying the right thing, not from decoration.
17. **Rule-of-three cadence and the closing flourish** in tooltips, body copy and empty states. Three real options are a list; three parallel clauses with nothing behind them are the tell.

**Typographic tells**

18. **Case drift.** Use sentence case by default. If the product uses title case for a particular type of element, use it consistently. `Save Changes` beside `Discard changes` reads as sloppy.
19. **Emoji, decorative status glyphs and box-drawing** on any user-facing surface.
20. **Italic sprawl.** Italic emphasis covers one to three words, rarely, never a whole headline or sentence. A heading with one word picked out in italic or colour on every slide is decoration, not emphasis.

**Labels that disagree**

21. **Several labels for one action or object.** `Get in touch`, `Let's talk` and `Contact us` on one page; `Archive` in the menu and `Move to storage` in the toast. One thing gets one word everywhere. When unifying, pick the word that cannot be misread out of context: `agent` alone can read as a person, `support bot` cannot.

**Narrating the machinery, and hedging**

22. **How the system knows instead of what is true.** A value is `stated by`, a tool `returned`, a size `was derived from the drawing`. `No size is stated. It was derived from the drawing.` → `Estimated 120 × 60 cm`. `Stated by 412 of 9,870 records` → `412 have one`, when the denominator does not change the decision. Keep a qualifier that changes the value's meaning, certainty or coverage. Show the mechanism only when it is the point, in one plain clause.
23. **The system as a character.** The product, its data or its personas answer, observe, speak or step forward: `Answered by Acme`, `Our engine noticed`, `Two reviewers step forward`. Say what the value is and where it came from: `Spotted by Acme` → `Taken from the product photo`.
24. **Clerical and courtroom register.** `States`, `attests`, `cites`, `is recorded as`, `per the source`, `Source ·`. Use `has`, `says`, `from`, `is`.
25. **Hedges and accounting qualifiers.** `Four of the six returned`, `where available`, `in most cases`, `nothing is guessed silently`. A qualifier stays only when it changes what the reader does next.
26. **A line under a heading that repeats it.** Cut it or make it say the next thing.
27. **A placeholder that repeats its label.** Show a format or a real example (`name@example.com`), or nothing. Leave helper text out unless someone would get the answer wrong without it.
28. **Software pronouns.** Apply the shared software rules to the whole sequence, from the heading and hint to the results.
29. **Vague uses of `hold`.** Check storage notices as well as headings and bookings. `Drafts are held on this device` → `Drafts are saved on this device.`

## Strings with a job

These come up in every product; write them this way unless the product has its own established pattern.

- **Buttons start with a verb and name the object:** `Save draft`, `Delete project`. Never `OK`, `Yes`, `No` or `Let's go!`. An icon button's accessible name follows the same rule: `Delete project`, not `Trash`.
- **Links name their destination.** `Read the billing docs`, never `Click here`. Two `Learn more` links on a page need suffixes: `Learn more about exports`.
- **Errors say what failed and how to fix it, beside the field:** `Enter a date as DD/MM/YYYY`, not `Invalid date`; `Unable to save. Check your connection and try again.`, not `Oops! Something went wrong.` No blame, no exclamation marks. Show a known requirement as helper text before the error.
- **Confirmations name the action and the object:** title `Delete 'Q3 report'?`, body says what is lost (`This permanently deletes the report and its 4 comments.`), buttons `Delete report` and `Cancel`. Never `Are you sure?`. A reversible, frequent action gets an undo instead: `Project archived. Undo`.
- **Status copy pairs:** `Saving changes…` resolves to `Changes saved`. No `successfully`. A failure says what did not happen, then the next step; a partial result gives both counts (`9 of 12 files uploaded. Retry 3`).
- **Empty states say what the place is and offer one next action.** A filtered empty state names the query and the exit: `No results for 'quarterly'. Clear filters`.
- **Toggles describe the on state:** `Send read receipts`, not `Don't send read receipts`.
- **Tone follows the stakes:** light in onboarding and empty states, neutral in settings, plain and unplayful in errors and destructive actions. Cut `Please` from routine instructions. Address the reader as `you`; `we` in an error reads as deflection.
- **Sentences are built whole.** `"You have " + n + " messages"` and `n === 1 ? "" : "s"` break in other languages. Report concatenated or hand-pluralised strings; restructure them only when asked.

## Steps

For a few labels, give direct edits and a line of explanation.

1. **Identify the audience** from the product or README. Be specific about the job or task, such as payroll administrators checking payslips. Ask only if plausible audiences would use different words.
2. **Learn the product's vocabulary.** Read any glossary first. List the noun used for each object and the verb for each action, and the case per element type, from the existing strings and locale files (`t(`, `locales/**/*.json`, `*.po`). New copy uses those words. With no glossary, judge by the test and list the unsettled terms in the report.
3. **Read each string on its own.** Include labels, headings, buttons, status lines, tooltips, empty states, errors, accessible names and template output. Try different counts and missing values where the template allows them.
4. **Use the shortest wording that stays clear.** Keep the detail needed for consent, error recovery or an unambiguous action. Edit the display text in templates. Preserve translation keys, IDs, stored values, placeholders, plural forms and format syntax. Flag a change that would need code or new data.
5. **Read neighbouring strings together** and check them in the running app when available. Verify that each status describes a state and each control names the action. If plain labels still leave the task unclear, report the problem with the layout or the way the task works.

## Where this fits

- A layout that confuses while every word is plain: `chiaroscuro`.
- Text size, weight and case: `typecase`.
