---
name: climb
description: "Hill-climb over repeated rounds using a benchmark, blind taste comparisons or both. Keep the best verified result. Not for one-shot critique (`review`) or live tuning knobs (`dial`)."
---

# Climb

Keep the best verified version (the **champion**). Each round tests one idea against it. A better version can still fall short of the goal.

## Choose the evidence

Read the request, then the project's relevant goals, principles, decisions and existing evaluations. Choose by what would convince the user. Read only the reference files for that choice before starting.

- **Measured** — a repeatable check can settle it, such as search relevance on labelled queries or time to first result. Read [Measurement](references/measured.md). Run it directly, without a taste judge or design preview.
- **Taste** — the result needs a judgement of the whole, such as the pacing of a film. Read [Blind comparison](references/taste.md). Use complementary craft and taste models.
- **Both** — the number and the experience can move independently, such as rendering a material more faithfully while keeping the composition convincing. Read both reference files. Keep the verdicts separate.

Build checks, accurate content and working controls are requirements in every mode. Their presence alone doesn't make a design climb measured.

## Set the target once

1. State the outcome, audience, hardest real inputs, what must stay and how to tell when it's good enough. Keep the user's own words, including praise and objections. Name the non-negotiable checks (the **hard bar**) and any allowed trade-offs. Treat inferred preferences as assumptions.
2. Set a budget of four attempts unless given another limit. Respect time, cost and permission limits. Agree the visual direction when taste applies.
3. Save the starting version (`r0`) and run the chosen checks. Keep reproducible checkpoints and evidence by round outside the repo, or use existing version control for code. Preserve unrelated edits. If the starting version fails the hard bar, fix and verify it before optimising. Keep the original evidence and use the repaired version as the baseline. Stop if that repair is outside scope.
4. Freeze the target and comparisons. If the user changes the target or the evaluation proves faulty, reassess the baseline and champion under the new conditions before continuing. Never compare across different tests.

## Run a round

1. **Predict.** Name one change, why it should help, which outcome should improve and what would disprove it. In a combined climb, choose the outcome to improve before seeing results. Protect any target already reached.
2. **Build.** Start from the champion. Make the smallest change that tests the idea. Keep the champion recoverable. Check a partner's claims against the actual work.
3. **Check.** Run the hard bar first. Inspect the real output or user journey. Reject broken candidates, lost functionality or weakened checks. Measure when applicable. If the candidate can still win, run the required blind comparison without leaking the numbers.
4. **Decide.** Promote only a clear win on the chosen outcome. In a combined climb, the other outcome must hold steady or improve. For example, hold a faster page that looks worse. Apply only trade-offs agreed up front, never average away a loss. If the choice genuinely needs the user, keep the champion and show the two alternatives with the cost of each.
5. **Record.** Keep a short running table in the conversation or scratch space. Include every attempt, hypothesis, result, failed check and reason to promote or hold. Restore the champion after a loss. Retry only when something relevant has changed.

## Stop and hand back

- **Target met.** The same version clears every required check and target. Where taste applies, craft and the blind judge must both accept it and the judge must see no material improvement left. Without a numeric target, use plateau or budget for the measured outcome.
- **Plateau.** After two comparable attempts without a win, test any assumption they share. Try one different approach if warranted and within budget. Stop if it also fails or there is no useful pivot.
- **Budget or blocker.** Stop at the limit, if evidence is unavailable or if only the user can settle a trade-off. Say which goals remain unmet or unverified.

Restore the winner at the delivery path, even if it was an earlier round. Verify it there, including final checks from the chosen reference files. If it fails, return to the last version that passes and verify that one. If none passes, say so.

Report in chat. Give the winning path or commit, the outcome against the target, why you stopped and what's still untested. Include the compact round table, measured results when applicable and blind verdicts when used. Distinguish agreement between models from user approval.
