# tests — would a break be caught?

Lens: `tests` (1 agent per shard, `review-runner`).

**Target: delete 90% of the tests and still cover every function completely.** The lens file owns the text
([tests.md](../../../agents/references/lenses/tests.md) § The target); the reviewer gets it first in its brief.

## Before the agent

`run prep` runs `tests-map` and `coverage` and addresses both to the `tests` lens. What they are:

1. `tests-map <scope>`: each changed source file and the test files that name or import it, or
   `NO TEST FILE FOUND`.
2. `coverage <scope>`: the coverage of the **changed lines** from an existing `lcov.info` or Cobertura report.
   It never runs the tests with coverage on its own; if there is no report, say so. A report older than the
   change says nothing about it.
3. The test gate from `gates`, when it is fast, run **twice**: a test that passes once and fails once is flaky.
   Pass both results in the four states.
4. **The count to beat:** the number of tests and the lines of test code in the scope, the run time of the suite, and the
   coverage per function when a report exists. Save them under `## tests`. No report: the project's own coverage command, if it has
   one and it is fast, with its output outside the repo; otherwise the reviewer maps functions to tests by reading.
5. **`tests-map` starts from the source, and the cut needs the tests too.** On a path scope that holds only source files, add the test
   files it names to the scope, so a reviewer may propose to delete them.

## Report emphasis

Two totals first: functions completely covered (`n of m`, now and after the added checks), and tests now -> after in
number, lines and percent. A plan that reaches 90% with a function uncovered has failed; a plan that covers everything and
stops at 60% is fine when the floor shows what each survivor alone catches.

A table first: changed or added non-trivial logic, whether a test would fail if it broke (`yes` / `weak` /
`no`), and the smallest check that would. Critical is money, security or data-integrity logic with no check.
A project whose docs record "no test suite" on purpose is not flagged for the absence, only for new logic with
no check at all. Executed is not asserted: covered lines in a test that checks nothing are still a gap.

## `--fix`

**Step 1, protect.** Write the smallest missing check for each `no`: one small test file or an `assert`-based self-check,
using real temporary directories and no framework or fixtures unless the project already uses them. Run it; it must pass
now. Write nothing you cannot run.

**Step 2, build the referee.** For every function in scope make a small break in a scratch copy (flip a comparison, drop a
guard, change a default) and record which tests fail. Replay the fixed bugs from `git log` that have a test. A break that no
test catches goes back to step 1. This list of breaks is frozen: it decides every deletion.

**Step 3, cut.** Show the list of tests and test files that go, each with its survivor, and ask once. Then one test file at a
time: merge, delete, run the suite and the list of breaks. Every break that was caught must still be caught; otherwise
put the files back. Go on until 90% is gone, or until taking away any surviving test lets a break through. That last
run is the floor, and it goes in the report.

A test is never deleted, loosened or skipped because it **fails**: a red test is a bug or a wrong test, and gets settled first.

## Next

`/code quality` if the tests exposed a bug.
