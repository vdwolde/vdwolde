# scopes — where to look

Two flags and an optional path. The scope says *where* to look; the mode says *what* to look for. Resolve it
with the helper, never by guessing: `node ~/.claude/skills/code/tools/code-tools.mjs scope <scope>`.

| You say | It reviews |
|---|---|
| `--changes` | **Everything that changed and is not on the remote yet:** unpushed commits, staged, unstaged and new files. Only the **changed lines**, with the rest of the file read for context; a deleted file is reviewed from the patch |
| `--all` | **The whole codebase**, in even shards, riskiest first |
| a path after either flag | Narrows it to a folder, file or glob: `/code security --all src/api`, `/code quality --changes src/api`. A path with no flag means `--all` inside that path |
| `--changes <ref>` | Everything different from that branch, tag or commit, plus anything uncommitted. `/code quality --changes main` is "this branch against main" |

**Aliases, so old habits keep working:** `--commit` is `--changes`. `--session` is `--changes`; intersect the
file list with the files this conversation touched, because the helper cannot see them. `--ref <r>` and a bare
ref (`/code main`) are `--changes <r>`. To review a PR, check out its branch and use `--changes main`.

Vendored runtimes (a folder below the root with `python.exe`, `python*._pth` or `node.exe`, and every
`node_modules/` or `site-packages/`) are left out; a path that names a place inside one brings it back.

## How `--changes` finds its base

The upstream branch if there is one, else `origin/HEAD`, `origin/main`, `origin/master`, `main` or `master`,
whichever resolves first, using the merge-base so only this line of work counts. With no base at all (a new
repo, no remote) it reviews the working tree and says so. If the working tree is clean and nothing is
unpushed, the scope is **empty and the run stops** before any agent starts: do not invent work.

## What each mode does with the scope

Nothing else is a flag. Each mode adds what it needs by itself: `run prep` and its playbook.

## Recommended scope per mode (the picker marks it)

`--changes` for `quality`, `performance`, `tests` and `docs`. `--changes` for `security` day to day, `--all` for
an audit. `--changes` for `everything` before a release, `--all` on inherited code.

## Cost, shards and the fast path

- **Shards.** `run init` splits by changed lines for `--changes` (removed lines that nothing
  replaced count for a fifth, also in a deleted file; budget 1500) and by lines for `--all` (budget 6000), riskiest
  shard first; `shards <scope>` previews the split. **Units = shards × the mode's lenses** (or × agent types when
  bundled), and `init` prints how many are left to dispatch after reusing finished ones.
- **Fast path and `--bundle`** (`SKILL.md` Step 2; the scope line says "fast-path eligible for quality: yes"):
  bundled shards are half the size (750 changed lines, 3000 lines).
