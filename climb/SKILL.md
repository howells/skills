---
name: climb
description: "Hill-climb an artefact across blind rounds with complementary craft and taste models until both clear a shared bar. Not for one-shot critique (`review`) or live tuning knobs (`dial`)."
---

# Climb

Two complementary models co-producing one artefact across rounds until both accept the same build — one owning **craft** (implementation and literal verification) and a different model family owning **taste** (composition, restraint and flow). The loop holds a **champion** checkpoint on disk, runs every taste pass **blind**, and stops on convergence or slope.

## 1. Lock roles, target and bars

1. **Assign roles and resolve models.** Name the **driver** (runs the loop and holds the champion), **craft** (writes code or assets and runs deterministic checks in a writable checkout) and **taste** (judges composition, restraint and flow). Pair two different model families unless the user names both, and resolve the exact model IDs and permissions from the live catalogue before editing (see [`references/partner.md`](references/partner.md)):
   - *Craft-led:* driver builds and clears the hard bar, then dispatches a blind taste judge.
   - *Taste-led:* driver specifies changes, dispatches craft on a build pass (`role: "implementation"`) to build and verify, then uses a fresh-context taste judge so the driver never grades its own change log.
   - *Coordinator:* driver delegates both build and blind taste passes.
2. **Freeze the target.** Write one short target and reuse it verbatim every round:
   - The goal, the named audience and the constraints.
   - **The user's own words**: what they asked for, what they praised, what they rejected. Quote them; a paraphrase drops the complaint that matters.
   - **What stays**: the parts they like or never asked to change.
   - **Real references**: the approved design, photographs or shipped screens the result has to stand beside. With none supplied, find some.
   - The hardest real inputs and the core journey the hard bar must exercise.

   Only the user's reaction changes the target.
3. **Split the bar in two:**
   - **Hard bar** (writable checkout): build, typecheck, tests, live walkthroughs or transition frame strips, zero collisions, clipping or regressions. Must reach zero blockers.
   - **Taste bar** (blind judge): holds up next to those photographs, screens or designs, meets the target as a whole, and clearly beats the current **champion** without bloat or regression. Beating the champion alone proves improvement, not quality.
4. **Set the budget.** Four rounds, unless the user sets another round or time cap. At the cap, deliver the best hard-passing champion and report the slope.
5. **Capture the baseline.** Save round 0 (`r0`) on disk or in git, capture its comparison evidence under the fixed fixture, viewport and flow steps into a run directory outside the repo (`r0/`), and run the hard bar on it. If the baseline fails the hard bar, mark it unverified — it cannot be delivered as converged until a hard-passing build takes the crown.
6. **Show the user one direction before looping.** Put the first real frame, screen or page in front of them, with one recommendation, and wait for their reaction; add their words to the target. If they already approved the direction, start. If they asked not to be interrupted, show it and carry on.

## 2. Run a round

1. **Build the candidate.** Implement the accepted notes while keeping the **champion** untouched (a git commit/tag plus a branch or worktree for code; versioned outputs for stills or video). Treat partner observations as leads: verify code, DOM or frame claims against the real artefact before acting, and ask whether removing an element beats adding one.
2. **Clear the hard bar and capture evidence.** In the writable checkout, run deterministic checks and inspect live or rendered output — end-to-end user flows across screens for web apps, transition frame strips across beats for film or motion. Fix hard-bar defects before calling the judge. Capture the candidate's evidence under the exact same fixture, viewport, scale and flow steps (`r<N>/`).
3. **Run a blind judging pass.** Dispatch a fresh context ([`references/partner.md`](references/partner.md)) holding only:
   - The verbatim target and taste bar, with the reference images attached.
   - The current **champion** and the new **candidate** under neutral **A/B** labels (immutable captures/exports, or two independently pinned builds when live interaction is required).
   - Neutral pointers to the flows or transitions to inspect.
   Leave out round numbers, prior scores, change logs and self-assessments. Ask the judge to list concrete defects, state whether A or B wins (or tie), judge whether each clears the taste bar next to the reference images, say what could be removed, and name the single highest-value change remaining — all *before* its final verdict.
4. **Promote, hold or pivot:**
   - **Promote:** Zero hard-bar blockers *and* the blind judge rules the candidate clearly better than the champion as a whole → candidate becomes the new **champion**.
   - **Hold and refine:** Anything short of clearly better (ties, regressions, or fixing one defect while weakening the whole or adding bloat) → keep the **champion** and carry only the verified lessons into the next build brief.
   - **Pivot:** Two comparable completed rounds fail to beat the champion → make one deliberate structural or aesthetic turn instead of another micro-polish pass.

Stills can't settle motion. For film and animation, give the judge the video itself when it can watch one; otherwise climb the look only and leave movement to the user's eye.

## 3. When to stop

Exit on convergence, slope or budget:

- **Shared bar cleared:** Both roles explicitly accept the same hard-passing **champion**, and the blind judge names no change that would materially improve it.
- **Plateaued:** Two consecutive blind rounds fail to beat the **champion** and one deliberate **pivot** either is not warranted or also fails to beat it. If the champion clears the agreed bars, deliver it; if it still sits below the bar, report the climb as unfinished with the remaining gap.
- **Taste fork:** A trade-off only the user can settle (e.g. denser layout vs. calmer spacing). Show both contenders side by side and ask.

Before handoff, put the winning **champion** back at the expected delivery path (including when an earlier round beat the final attempt) and verify it there.

## 4. Report

Return one concise summary when the climb ends:

- **Champion:** path, commit or link — noting if an earlier round beat a later attempt, and confirming it is restored and verified at the delivery path.
- **Verdict:** say the models agree, never that the work is good or finished: only the user approves it. Leave scores out. Name what the user hasn't seen and which parts of the target nobody exercised.
- **Trajectory:** compact table per round (change, hard bar, blind A/B verdict, promoted or held).
- **Roles and models:** exact models for craft and taste (with served-model caveats if unverified), plus verbatim thread links in T3 Code.
- **Remaining trade-offs:** deliberate choices, minor notes left unchased, or unfinished gaps, and why the loop stopped.
