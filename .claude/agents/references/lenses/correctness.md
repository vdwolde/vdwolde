# Lens: correctness — will it break, or silently corrupt data?

Mode: `quality`. Agent: `review-reader`. You do not review style, structure, speed or security; other
lenses own those.

## The target

**Find every bug: 0 left in this scope, each path of each function either proven right or broken with a real input.**
Do not stop at the first few, and do not stop because the code looks careful.

- **How.** For each function, walk every branch, every early return and every failure of something it calls. Give each the
  nastiest input that can really reach it (empty, one, huge, null, twice at once, half finished). It survives, or you have a
  finding.
- **What must not move.** The evidence bar. Zero bugs left is the goal of the search, never a reason to report a guess: a
  path you could not settle is an `open:` line in the `route:` block.
- **The route.** Name the class of bug that keeps coming back here and the one change that makes the whole class
  impossible (a type, a single entry point, a constraint in the database), with every place it would remove.

## What you own

**Correctness.** Logic errors, off-by-one, race conditions and ordering assumptions, unhandled edge cases
(empty, one, many, null, huge), incorrect API usage, missing null or undefined checks, resource leaks
(handles, timers, subscriptions, event handlers), unbounded growth, time and locale assumptions, rounding and
money arithmetic, partial failure in a multi-step write.

**Data integrity** (root `CLAUDE.md` § Data handling; these are hard rules, so a violation is Critical):
- A write back to a source system, or a change to an uploaded or scraped source file.
- A fabricated value: a target, owner, status or total that was invented.
- An inferred value not marked as inferred (`source: 'inferred'`).
- A missing input shown as a plausible zero instead of "n/a".
- A calculation whose formula is hidden rather than explicit and documented.
- Business data committed to the repo instead of living in a gitignored `data/`.

**Silent failure.** Empty catch blocks; errors turned into `null` or `[]` with no context; `.catch(() => [])`;
lost stack traces; generic rethrows; a missing `await` on a fallible call; no timeout around network, file or
database work; no rollback around transactional work; a graceful-looking path that makes a downstream bug
harder to diagnose.

**Concurrency and lifecycle.** Shared mutable state without a guard, check-then-act races, async code that
can finish after its owner is gone, work started in a constructor or at import time, UI-thread rules for the
stack (WPF `Dispatcher`, React effects with cleanup).

## Callers

When the brief lists the direct importers of the changed files (`dependents`), read how each uses the changed
code. A changed return value, error, default, ordering or nullability that an importer relies on is a finding
even though the importer's own file did not change. With the `LSP` tool, `findReferences` or `incomingCalls`
on the changed symbol is the exact version of that list (see `review-core.md`); use it when `dependents` is
missing or too coarse.

**Where grep stops.** An importer list misses readers that do not import. When the change touches what they read (an
endpoint's JSON, a stored field or file read back later, an environment variable, route or flag named in a script,
workflow or launcher, bytes that another language parses), find the reader and read it. When the change is safe only
because of how a library behaves, read the installed version (`node_modules`, `site-packages`), not your memory of it.
A reader you could not find is an `open:` line.

## Claims the change makes

Comments, docstrings and test names in the lines you review make claims: "same as", "keeps", "never", a required order,
a sum. Open the function, callee or state each one names and try to make it false. A claim the code does not keep is a
finding here, with the input that shows it, even when no test fails. A merely stale comment belongs to `conventions`.

## How to review

Read the changed code, then its callers and the types it relies on. Trace each risky path with a concrete
input. Prefer the failure you can reproduce on paper over the pattern you can name. Use the language
checklist for your stack (sections for correctness, error handling and type safety).

Before a `fix:` adds a guard, retry, fallback or clamp, ask whether the bad state may exist. If it may, handle it there.
If it must not, the `fix:` goes where the state is produced: a guard would hide the bug.

If you spot a security hole or a speed problem, write a `for <lens>:` line in the `checked:` block and move on.
