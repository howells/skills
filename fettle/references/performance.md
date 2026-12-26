# Performance review

Trace a repeated operation from its caller to the work it triggers. For a whole codebase, survey each source root before choosing what to measure. Use the project's own tools and pick the checks that fit. Keep the review read-only. Use a disposable local copy for probes that edit code or clear caches.

## What gets loaded?

Follow one small public call through the built package. Inspect the production bundle or startup trace for unrelated data, clients and initialisation. A bundler may read a module and emit none of it. For example, check whether a colour comparison ships a dictionary, then try a real name lookup as a control. Measure the first usable interaction separately if claiming a page got faster.

## What runs before the first assertion?

Run one representative test. Separate discovery, transforms, imports and setup from the test body. Does a calculation start an editor, browser or database? Trace which setup it actually uses. Keep a test that needs the full environment as a control. Preserve isolation for shared state and mocks.

## How long does feedback take?

Time the same small edit through the first useful failure, then the passing rerun after correction. Record cold and warm runs separately and say which caches were warm. Reuse the same inputs and worker limits unless one of those is the variable under test. Repeat noisy timings and give the median and run count.

## What runs together?

Follow the root command through task dependencies, forwarding scripts and trailing shell steps. Check which tasks actually execute, how many workers each starts and what a filtered run inherits. Compare observed peak concurrency and memory pressure with the configured limits. Two parallel tasks with four workers each can start eight workers. Confirm overlap before blaming contention.

## Did the same work run?

Match intended files to the paths each runner collects, then compare the case names and outcomes before and after. One duplicate can hide one missing file. Account for skips, retries, separate suites and empty filters. Distinguish reusing compiled code from reusing a test result. Where safe, break an assertion locally and check the normal command fails for that reason with a warm cache. Restore it and rerun. Keep probes away from live services.

## Report the evidence

Use Fettle's usual clusters. In **Cost**, give the measured result, the command or interaction and the exact sample. In **Direction**, name the work to remove and where. In **Keep**, give the check that would catch a regression. Put unmeasured suspicions in coverage. Reserve speedup claims for like-for-like comparisons.
