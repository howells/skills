# Measurement

## Before changing the work

- Choose one primary measure and its direction. Name the target if one exists, the smallest gain worth keeping and the limits on other outcomes. For instance, serve the same queries faster without losing relevant results or increasing the error rate. Take thresholds from the brief or project. State any proposed assumptions before testing.
- Reuse the project's evaluation and real inputs. Record the command, data version, environment, workload, repetitions and summary statistic. Keep easy and difficult cases. Reserve unseen cases for final verification when available, within the same corpus. Don't tune on them.
- **Check sensitivity.** Compare known good and bad cases or introduce a reversible defect in an isolated copy. Check the measure moves in the expected direction and remove the defect. A check that can't detect the problem needs fixing first.
- **Check noise.** Repeat the unchanged baseline under identical conditions. Record the spread and set a margin that covers normal variation. If the gain you care about is buried in noise, improve the experiment or report that you can't distinguish it. For deterministic checks, confirm repeatability.

## Compare

Run the frozen check on champion and candidate. For noisy measures, alternate runs and compare matched samples. Keep cold and warm results separate. Include failed attempts, errors and work completed. For quality measures, inspect changed cases, especially losses hidden by an average.

A win must beat the champion beyond normal variation **and** reach the smallest worthwhile gain. Treat changes within noise as ties. A smaller real gain can protect a metric but cannot win a round on its own. A drop beyond noise is a loss. Protect other limits against the original baseline and compare a protected metric against its best confirmed value so small losses can't accumulate.

Reject shortcuts such as skipping hard inputs, recognising fixtures, moving thresholds or doing less work than the user needs. One lucky run proves nothing.

## Confirm

Repeat the winning comparison against the baseline at handoff. Check reserved cases once if available. If they expose a regression, withdraw the claim and report it. Keep those cases out of tuning. Report the command, sample size, baseline and winner with units, spread, change and any regressions or limits on the evidence.
