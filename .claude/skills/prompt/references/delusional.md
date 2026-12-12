# delusional — raise every prompt to an order-of-magnitude target with a proven floor

Every mode runs this pass. It raises the **target**, never the **scope**: the same axis, 10x to 100x further,
pinned to an invariant that does not move, judged by a referee frozen before any change, and closed only by a
measured floor. A modest ask gets a modest patch that looks finished while the real problem stays; a target
too big for tuning forces the run to remove whole layers instead. If the user says **"tame"**, skip this pass
and use the plain shapes; say `tame` on the Target line.

Idea credit and what was kept or rejected: `Development Base/.claude/TOOLING.md` § `/prompt`.
The run-time rules live in [mission-protocol.md](mission-protocol.md); this file says how to write a prompt that
uses them.

## Step A — Raise the target (work it out; show only the result)

1. **Today's ask.** The small, safe improvement the wording is really asking for, and the local-minimum patch
   it invites.
2. **One lever** on the axis the user already named. Two only when both push the same axis.

   | Lever | Target shape | Example |
   |---|---|---|
   | Number leap | 10x to 100x on a measured number | "100x faster to first content", "a tenth of the bundle" |
   | Radical subtraction | 50% or more gone, nothing lost | "half the code", "80% of the tests", "half the steps" |
   | Total systematization | every case, not this case | "every fixed bug becomes a test", "every route in the harness" |
   | Exhaustive proof | every hidden rule proven or broken | "every implicit invariant: a proof or a counterexample" |

   Never add a feature, a dashboard or a side quest: "faster" may become "100x faster", never "faster and a
   cache admin page". **"Every" ends at the thing the user named.** "Every place this label appears" is the same
   job; "every label in the app" is a bigger one. If the universal form reaches files or areas the user did not
   mention, name them on the `Raised:` line, so the user can cut them before the run starts.
3. **The invariant.** What stays exactly as it is while the target moves: behaviour, output, contracts,
   security controls, data. Write how it is checked. Reaching the target by bending it counts as zero.
4. **The referee.** What is captured from the unchanged code before the first change (tests, golden outputs,
   a characterisation harness, screenshots, sample diffs), and how a third person reruns it.
5. **The floor.** The lower-bound experiment for this lever ([mission-protocol.md](mission-protocol.md) § 7),
   made concrete for this task: which bare runtime, which unavoidable call, which universe to enumerate.
6. **The first slice.** The smallest piece of the big target that can be finished and verified first.

**Ground the numbers.** Use what is cheap to read: the project's `REVIEW.md` gates, an existing benchmark or
perf note, `git log`. If grounding needs more than about 3 reads, dispatch one scout (Agent tool,
`model: haiku`, `effort: medium`, read-only) with an output contract. Never invent a baseline: write
`measure in Phase 0`. A number the user gave is indicative; the run's own measurement wins.

**Aim at what the user wants moved, not at what is easy to count.** Ask: could this number reach its target while the
user is still unhappy? ("Delete 80% of the tests" while the suite checks less; "half the words" while the point is
gone.) If so, put what they care about in the invariant, or choose another measure.

**Pick the lever the task can bear.** A one-file change gets the systematization or proof lever on its own
axis ("every place the label appears, 0 left"), not a 100x speed mission. A target that is binary ("every",
"0 left") needs no lower-bound experiment: it is met, or it ends with the short certificate (protocol § 8), which
lists each item it could not reach with the evidence. A metric target is met, or ends with an accepted floor certificate.

## Scale to the brief size

The brief keeps the size [write.md](write.md) picks; the raise fits inside it.

| Size | What the raise adds |
|---|---|
| One-liner | The universal form of the task and its proof in `Done when` (a grep, a test). No team, no protocol |
| Standard | Target, Invariant, Referee, Levers, Floor and First slice, plus the line that cites the protocol. One track |
| Full | As Standard, with up to 3 tracks, a lever list per track and the anti-gaming lines specific to the task |
| Claude chat/API | The self-proof block (below). No team: a single turn cannot dispatch |

## The shape in a Claude Code brief

[write.md](write.md) § "Claude Code: the Task Brief" owns the template: the protocol line, then Target, Invariant,
Referee, Levers, Floor and First slice, then Scope, Authority and Gates. The team, the routing, the default authority
and the stop rules come from the protocol; do not copy them into the brief.

**Why authority replaces stop-and-ask.** The user wants the run to make every change without stopping, on the
current branch, with git as the backup. The brief is the explicit, pre-approved instruction that
`Development Base/CLAUDE.md` § Stop and ask before allows, and it is the user's own request to commit each kept
slice locally. What the protocol still forbids (push, production, secrets, the invariant, files git does not
hold) is what git cannot undo or what would fake the result; such a lead is parked with its measured gain,
and the run goes on.

## Cloud runs: cite the repo's copy, or inline

A cloud routine runs in a fresh checkout. Every project the toolkit is synced to carries the protocol in its own repo,
so the brief cites that copy: `read .claude/skills/prompt/references/mission-protocol.md in this repo first`. Check
that the file is there and pushed (`git ls-files` in the project, then `git status -sb`). Only for a repo without it,
put the block below in the brief instead; it is a summary, so it is the weaker form.

In both cases name the output destination in place of local commits: nothing a cloud run commits outlives it unless it
is written to that destination.

```text
Rules of the run: Phase 0 first (baselines as median of 5 with commands and logs; the referee captured twice
and identical, then frozen; known-failing gates recorded). Then slices: one change each, gates after each; copy
the files before each slice and put them back on any failure; a different agent re-runs the checks. A gain
inside the spread is no gain. Never: skip or loosen a test, special-case the benchmark, warm a cold measure,
move code instead of removing it, change the invariant or the referee, push, touch production or a secret. Ask
nothing: park a decision with its measured gain and go on. A binary target ends when it is met, or with the full
list of open items, each with its evidence. For a metric: stop only with the target met or a floor proven by a measured
lower-bound experiment, a 95% attribution of the gap, a removal experiment per invariant item and a failed
counter-attack. Out of budget means "open", never "floor". Write the ledger and the report to <destination>.
```

## Claude chat/API: the self-proof

One turn cannot orchestrate, so the answer has to prove itself. Raise the target the same way, then add:

```text
<target>[The raised target: every item, zero invented facts, a number.]</target>
<invariant>[What must not change: meaning, facts, the user's constraints.]</invariant>
<self_check>
Before the final answer: check every item against the target and the invariant and fix what fails. Then list,
under "Limits", each place the answer falls short of the target and the constraint that holds it there. A
limit without a named constraint is not a limit: fix it instead. Never claim the target is met when it is not.
</self_check>
```

**The proof must not break the product.** When other software reads the answer (JSON, CSV, code, a fixed template), the
self-check stays silent, or its result goes in a field the schema already has: never an extra "Limits" section. When
the answer is creative or conversational (a toast, a name, a short reply), use only the first sentence of the block:
the reader wants the text, not its audit. A target there is a sharper test of the same wish ("every line names
something only this person did"), not a number.

## Per mode

- **write.** Step A, then the size table above.
- **fix.** Check the ambition patterns (35 to 45 in [patterns.md](patterns.md)) first; a tame prompt's top
  change is the raise. If the user stated a smaller number ("20% faster"), raising it changes their stated
  intent: say so first.
- **adapt.** Carry the target, invariant, referee and floor over unchanged. Into chat/API they become the
  self-proof; into a cloud routine, the repo's copy of the protocol or the inline block; into Claude Code, the
  protocol pointer.
- **plan.** Brief 0 is the ground truth: baselines, the referee and the floor experiments, frozen for every
  later brief. Each target is a track. The referee row of the ownership matrix belongs to the orchestrator
  only. Every brief cites the protocol.
- **agent.** Raise the durable thing's bar on the proof or systematization axis: a reviewer covers every file
  in scope and proves each finding with a quoted line or a command, and says `nothing found` only after it
  lists what it covered; a `CLAUDE.md` rule becomes a check that makes the violation impossible; a system prompt
  carries the self-proof. A subagent made as a mission worker names its model (`model: haiku` for scouts,
  `model: sonnet` for workers and verifiers) and is dispatched at medium effort.
- **unattended.** The per-run bounds stay (time, cost, files), but the mission continues across runs through
  the ledger: a run that hits a bound writes `open` and the next step, and never writes a floor without an
  accepted certificate. The first scheduled run does Phase 0 only; it doubles as the dry run.

## Output line

`SKILL.md` § Output format owns the `Raised:` line and the setup note.
