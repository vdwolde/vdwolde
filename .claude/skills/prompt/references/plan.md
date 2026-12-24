# plan — one big task becomes an ordered set of briefs

For a task too big for one brief: several files or areas, several stages, or parts that could run in parallel.
Target: Claude Code. This is the one mode that returns more than one prompt. It also handles the second half
of the job: a brief that failed or changed an assumption, and the rest of the plan has to follow (see
**Re-plan**).

## Process

1. **Read what owns the facts** by path, not by copy: `.claude/STACK.md`, `DECISIONS.md`, `PRODUCT.md` and
   the project's `REVIEW.md` (for the gate). Ask at most the questions the plan cannot go on without.
2. **Cut by disjoint scope, not by topic.** Each brief owns a set of files that no other brief touches. Build
   the ownership matrix (below) and fix every file that has two owners: give it one owner and make the other
   brief read it only, or merge the two briefs. If two parts cannot be separated, they are one brief.
3. **Ground truth first.** Raise the target with [delusional.md](delusional.md) Step A; each target becomes a
   track. **Brief 0** is the ground truth: Phase 0 of [mission-protocol.md](mission-protocol.md) (baselines,
   the referee, the floor experiments, the holdout split), frozen for every later brief. The referee row of
   the ownership matrix belongs to the orchestrator only: no later brief writes it. **Contract second:** if
   two briefs share an interface (a type, an API shape, a schema, a file format, a function signature),
   **Brief 1** produces only that contract (the types, the schema, a stub), alone in its wave, and every brief
   that uses it depends on it. It comes after Brief 0, because the referee must be captured from unchanged code.
   Both are then frozen: a later brief that needs a different contract parks that in the ledger and finishes what
   it can, and the plan is re-planned.
4. **Order into waves.** A wave is the briefs that can run at the same time because they depend on nothing in
   the same wave. Put a checkpoint between waves: the project's gate command, run once, before the next wave
   starts.
5. **Size and risk each brief.** Size: **S** (about 3 files or fewer), **M** (up to about 8), **L** (more: split
   it). Risk: **high** when it touches a schema or migration, a security path, a deletion or a public
   interface; **medium** when it changes behaviour other code relies on; otherwise **low**. Put high-risk
   briefs as early as their dependencies allow, so a surprise arrives while the rest can still change, and
   write each of them in the **Full** size from [write.md](write.md) (plan first, checkpoints, rollback).
   **Coverage check.** List each requirement and limit of the request. Put each requirement in a brief's Target and each
   limit in the Invariant of every brief it binds, or list it as `left out` with the reason.
   **Checkpoint the skeleton.** Steps 1 to 5 are the expensive thinking (reading the owning docs, cutting by
   scope, the matrix, the waves, sizes and risks), and the briefs in step 6 are mostly a rewrite of it. So
   once step 5 is done, `start prompt "plan:<task in a few words>" --root <project>` and `save skeleton` the
   table, the ownership matrix, the coverage list, the gate command and the paths of the docs you read (pointers, not
   copies) (`node ~/.claude/tools/checkpoint.mjs`, state in the gitignored `.state/claude-checkpoints/` of
   Development Base). If a usage limit cuts the briefs short, the same request, or `/prompt resume` (`list prompt`, latest `OPEN` job), loads the
   skeleton and goes straight to step 6. The briefs themselves are not saved: they would be written twice.
   `finish prompt` after delivering.
6. **Write each brief standalone**, in the Task Brief shape from [write.md](write.md): the protocol line, Objective, Context
   (pointers, plus what the earlier briefs produced and where), its track's Target, Invariant, Referee (Brief 0's,
   by path), Levers, Floor and First slice, then Scope, Authority, Gates and Mission folder. Every brief names the
   **same** mission folder. Add one field: **Hands off**, what it leaves for the next brief (the files, names or
   contracts the next brief relies on). A brief must make sense with no other brief and no conversation open next
   to it.
7. **One state file: the mission's `LEDGER.md`** (protocol § 9). Each brief's report ends with its
   Hands off; the orchestrator writes it into the ledger (with one session per brief, that session does),
   and each later brief's Context begins "Read `<mission folder>/LEDGER.md` first". `.claude/HANDOFF.md`, if the
   project keeps one, gets a single entry that points at the ledger, written by the orchestrator at the end of a
   wave, so no two parallel briefs write the same file. The ledger is gitignored: if a later brief runs on the other
   machine, the user copies the mission folder along.
8. **Show the count first.** If the plan has more than six briefs, say so and ask whether to continue or to
   merge, before writing them all out.

## The ownership matrix

One row per file or folder, one column per brief. `W` means the brief writes it, `R` means it only reads it.
**Every row has exactly one `W`.** Print the matrix with the plan, because it is what lets the briefs run in
parallel without colliding.

```text
| File or folder        | B0 | B1 | B2 | B3 |
|-----------------------|----|----|----|----|
| referee, baselines    | W  | R  | R  | R  |
| src/types.ts          | R  | W  | R  | R  |
| src/api/              | R  |    | W  |    |
| src/ui/               | R  |    | R  | W  |
| package.json, lockfile|    |    |    | W  |
```

Files every brief tends to want (a lockfile, a routes table, an index that re-exports, a README) get one named
owner: usually the **last** brief of a wave, or a small wiring brief at the end.

## Output

```text
Plan: <n> briefs in <w> waves. Gate between waves: <command>.

| # | Brief | Wave | Size | Risk | Depends on | Writes | Reads |
|---|---|---|---|---|---|---|---|
| 0 | Ground truth | 0 | S | low | none | <mission folder> | <paths> |
| 1 | <contract, only if briefs share one> | 1 | S | low | 0 | <paths> | <paths> |

Ownership matrix: <the matrix above>
Coverage: <requirement or limit -> brief, or left out: why>

Briefs, in run order:
### Brief 0: <name>
[the full brief]

How to run it: <see below>
```

## How to run it (suggest, never start)

Default: one orchestrator session (Opus at extra high effort) that runs the plan under the mission protocol and
hands each brief to a worker subagent (Sonnet at high effort), wave by wave, with the gate between waves.
Briefs in the same wave touch disjoint files; parallel workers each get their own worktree in the mission
folder (protocol § 2). One session per brief also works: the ledger carries the state. Use a Workflow script
only if the user has asked for multi-agent orchestration in their own words. Never launch any of this: the
user does.

## Re-plan: a brief failed, or a fact changed

The user pastes what happened (the result, the ledger's slice rows, or a summary of the diff). Then:

1. **Restate the changed fact in one line** and say whether it was a failure, a surprise in the code or a change
   of mind.
2. **Find what it touches** with the ownership matrix and the Depends on column: which later briefs read or
   write what changed.
3. **Return only the changed briefs** and the updated table, marking the others `unchanged`. A finished brief
   is a fact: do not redo it. A failed one is rewritten smaller, or split.
4. If the **contract** changed, re-issue the contract brief first and re-check everything that depends on it. If the
   **referee** was wrong, re-issue Brief 0: every result judged by the old one is `open` again.
5. Any brief already run that now conflicts becomes a small **repair brief**, in its own wave, rather than a
   rewrite of history.

## Rules

Every brief cites the mission protocol, whose never-list forbids pushing; local commits per kept slice follow
the brief's Authority line. No brief assumes a decision another brief has not made yet. A track stops only with
its target met or an accepted floor certificate. If a brief is still too big (over the Full size of
[write.md](write.md)), split it again.

## Next

For a brief that will run with nobody watching, suggest `unattended`.
