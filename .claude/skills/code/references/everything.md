# everything — all modes in one pass

Lenses: `correctness`, `design`, `conventions`, `performance`, `security`, `tests`, `docs` (7 agents per
shard: 4 `review-reader`, 3 `review-runner`), plus `change-safety` when triggered. On `--all` the `design` lens
also runs its Architecture section over the whole scope. The fast path does not apply: it is for a single
`quality` run.

**Targets:** each lens brings its own (`SKILL.md`, the table at the top), and they pull on each other on purpose: half the code,
100x faster and 90% fewer tests, while every function stays covered and every entry point closed. Where two routes
collide, protection wins: correctness and security first, then tests, then the cuts.

## Cost first

`run init --modes everything <scope>` prints the plan: `7 lenses × <S> shards = <U> units` (8 lenses when
change-safety is triggered), minus any finished units it reused. A small `--changes` scope is 7 runs and needs no
confirmation. This is the expensive mode, and the one a usage limit most often interrupts: for a quick check use
`quality`, and when usage is the constraint add `--bundle` (2 agents per shard instead of 7).

## Before the agents

Every deterministic check from the other playbooks, run once and shared: `run prep` does `prefilter`, `deps`,
`dependents`, `entrypoints`, `domains`, `history`, `tests-map`, `coverage`, `names` and `doclinks` and addresses
each output to the lenses that need it, so each lens gets only the leads and outputs it needs. You run the fast
gates, the test gate when fast (twice, for flakiness), and the dependency audit (reported `unavailable` if it
cannot run).

## De-duplicate across lenses, then verify once

The same line is often flagged by two or three lenses; `run merge` collapses the ones worded alike; join the others with
`run edit F3 --join F7`. Where one lens clearly owns the
finding (a vulnerability stays the security lens's), fix the record with `run edit`. The security lens's trailing
blocks and the recon and coverage-critic units of a large `--all` run follow [security.md](security.md).

## Report emphasis

One verdict, then a one-line verdict per mode (quality, performance, security, tests, docs), the gates table,
and the findings grouped by mode, Critical first inside each.

## Next

The mode with the worst verdict, with `--fix` if the user wants it applied.
