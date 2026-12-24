# resume — runs that survive a usage limit

## What is stored, and where

`.state/claude-code-review/<project>-<hash>/` in the repo that holds the tool: Development Base on this machine, for
every project; the project's own clone in a cloud session (override with `CODE_REVIEW_STATE`). The folder carries its
own `.gitignore`, because `SyncProjects.ps1` commits a dirty tree. Plain files, safe to delete by hand.

| Path | Holds |
|---|---|
| `runs/<id>/run.json` | the ledger: scope, shards (files, content hashes, ranges), units and their status, a halt marker |
| `runs/<id>/briefs/<unit>.md` | each unit's brief, written when it is dispatched (it carries the core rules, the lens, the checklists and the shared context), so a dispatch is one short prompt |
| `runs/<id>/inbox/` | replies the stop hook stored that `run` has not yet folded into the ledger (`<unit>@<key>.md`, or `.fail`, with the key of the brief the agent read); every `run` command folds them in first. A reply goes to the unit with that key. If the last `run init` planned no such unit, it is kept as `results/<key>.md` |
| `runs/<id>/artifacts/` | `prep.md` (generated shared context), `shared.md` (what you saved: gates, trust sketch), `merged.md` (the open findings), `report.md` |
| `runs/<id>/merged.json` | the merged findings (F-ids, verdicts, drops, leads), which `run merge`, `edit`, `verify-plan`, `verdicts` and `report` read and write |
| `runs/<id>/results/<unit>.md` | results of verify, second-look and gap units |
| `results/<key>.md` | results of lens units, named by their key (below), shared by every run in this project |
| `archive/` | runs set aside by `--fresh`; a later resume of the fresh run reuses only what that run finished |

The run id is a hash of the modes, the scope arguments and the flags, so the same request finds its own run.

## Units and keys

A **unit** is one agent run: a shard crossed with a lens, or, bundled, with one agent type's lens group. Its
**key** is a hash of the agent, the lens files, `review-core.md`, the project's `CLAUDE.md` and
`.claude/REVIEW.md`, the language checklists, the security references of a security unit, and the shard's file
contents and changed ranges. A stored result is reused only while the key is unchanged and the result is under 14
days old. Edit a file, a lens or a rule and exactly the units
that depended on it re-run. Not in the key: the shared context and the leads, which derive from the same files.

On a re-init, shard groups whose files are all unchanged are kept as they were, and only the changed or new
files are re-sharded, so one edit does not reshuffle every shard and throw away finished units.

## Halt, retry and status

The loop is `SKILL.md`'s. Beyond it:

- `run fail` with a limit-shaped reason (or `--limit`) halts the run like a limit-shaped reply does. A limit that
  cuts agents already in flight loses only those agents; their units go back to pending.
- Units left `running` by a dead session are pending again at the next `run init`.
- A unit that used its three attempts is reported as failed.
- `run status` prints coverage (shards fully reviewed by every lens), the halt, and the resume command.
  `run list` shows every run for the project, unfinished ones marked.

## What this cannot do

It cannot save an agent that is cut off mid-read: that unit re-runs from the start, and the prompt cache does
not survive a limit reset. Smaller shards and bundling decisions trade this: more, smaller units lose less per
cut but read shared context more often. Reuse is by content, so it cannot see a change in a file the reviewer
only read for context (a caller, a type); the 14-day cap and `--fresh` are the guard.
