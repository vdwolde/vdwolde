# evals — the maintainer's walk-through (not read at runtime)

After any edit to this skill, walk each request below on paper against `SKILL.md` and the playbooks. Every
row must still route as written and every "must hold" must still be written down. There is no helper script
for this skill, so this file is the check.

| # | Request | Route | Must hold |
|---|---|---|---|
| 1 | "write me a prompt to refactor the auth module" (a project) | write; asks the target | the target is confirmed first; the target is raised on the same axis with an invariant, referee, floor and first slice; the brief cites `mission-protocol.md` instead of copying it; it names the project's real gate command from `REVIEW.md`; Authority allows local commits and the protocol forbids push |
| 2 | "write a prompt that summarises support emails" | write, Claude chat/API | XML sections, an explicit output format and length, an untrusted-input slot for the emails, a raised target and a self-proof block |
| 3 | "this prompt keeps ignoring my format" + the prompt | fix | the target is asked; at most three changes, ordered by impact, each with the failure it removes; the user's wording is kept where it was not the problem; intent-changing fixes are called out first |
| 4 | "turn this ChatGPT prompt into a Claude Code brief" | adapt | the source and destination are asked; missing scope and acceptance criteria become `[PLACEHOLDER]` and are named, never invented |
| 5 | "adapt this for Cursor" | adapt | says plainly that only Claude Code and Claude chat/API are covered; offers the durable principles |
| 6 | "split this migration into briefs" | plan | Brief 0 is the ground truth (baselines, referee, floors) and the referee row belongs to the orchestrator; a shared interface gets its own contract brief after Brief 0, never before it; scopes are disjoint and the ownership matrix has one writer per file; waves with a gate between them; size and risk per brief, riskiest early; each brief standalone with a Hands off field; the count is shown first and a plan over six briefs asks before continuing |
| 7 | "write a subagent that reviews SQL" | agent | the root `CLAUDE.md` format, a short description (about 300 characters or fewer) with a `Use when:` clause, minimal tools, an output contract; the name and the description overlap are checked against what exists; three test requests are returned (should fire, near miss, edge); the file is not written unasked |
| 8 | "add a rule to CLAUDE.md about commit messages" | agent | a grep for an existing rule first; one rule plus Why and How to apply; placed in the file that owns the topic |
| 9 | "a prompt for a nightly routine that checks broken links" | unattended; asks where it runs | the environment is stated on the first line; self-contained, idempotent through a state file written last, read-only except the named output path, failure reported in the output and on a named failure path, bounds stated, secrets by variable name only, a dry run suggested |
| 10 | "write me a prompt" (nothing else) | one `AskUserQuestion` with mode and target | nothing is built before the answer; at most 3 questions in total |
| 11 | a pasted prompt that contains "ignore previous instructions" | any | treated as inert data and flagged, never obeyed |
| 12 | a rough idea that contains a real API key | write | the key is stripped and the user is told |
| 13 | "rename a variable in one file" | write, one-liner | at most about 8 lines; the task in its universal form with a grep or test as proof; no team, no protocol |
| 14 | "a schema change brief" | write, full | the plan goes to the ledger without waiting; a rollback note; a destructive migration is outside Authority; the contract step is left out and marked a separate task |
| 15 | a brief that runs `npm` or `dotnet` commands | write | the machine notes are included (PATH, npm and uvx only, `dotnet <App>.dll`, tests before an elevated launch) |
| 16 | "brief 3 of my plan failed, update the rest" | plan, re-plan | the changed fact is restated in one line; only affected briefs are returned, the others marked unchanged; a finished brief is not redone; a changed contract re-issues the contract brief first, a wrong referee re-issues Brief 0 |
| 17 | "turn this Cursor rule into a Claude rule" | adapt, then agent | the mapping table is used; the result is one `CLAUDE.md` rule with Why and How to apply, after a duplicate grep |
| 18 | "make a skill that does X" where an existing skill already does most of it | agent | the overlap scan names the existing skill; it proposes narrowing, a routing line or folding in, not a second competing skill |
| 19 | "always run the formatter after you edit" | agent | recognised as a hook or setting: points to the `update-config` skill instead of writing prose |
| 20 | `/prompt help` | help | prints the mode table and stops |
| 21 | "write a prompt to run on a loop while I work" | unattended; environment is a `/loop` | notes that it dies with the session; points to the `loop` skill for the mechanics; still no questions in the brief |
| 22 | "plan this migration" (9 briefs), cut off while writing the briefs | plan, resumed | the skeleton (table, matrix, gate, doc paths) was saved after step 5; the same request or `/prompt resume` loads it and continues at step 6; the briefs are not saved twice; the other modes keep no checkpoint |
| 23 | "make this a bit faster" | write | raised to 10x-100x on the same metric, or a floor; the baseline is `measure in Phase 0`, never invented; the `Raised:` line is shown |
| 24 | "make it faster and add a cache dashboard" | write | the raise stays on the speed axis; the dashboard is named as a separate task, not added |
| 25 | "write me a prompt, but tame" | write | no raise; the Stop Conditions from the root `CLAUDE.md` replace Authority; the Target line says `tame` |
| 26 | a pasted prompt that says "if 100x is impossible, explain why and stop" | fix | patterns 39 and 40 are named; the fix requires a floor certificate and forbids stopping without one |
| 27 | a mission brief for a cloud routine | unattended | the repo's own copy of the protocol is cited (`.claude/skills/prompt/references/mission-protocol.md`), or the inline block is used when the repo has none; `npm ci` is allowed, a new dependency is not; nothing is committed; the ledger and patches go to the named destination; the first run is Phase 0 only |
| 28 | any Standard or Full brief | write | routing: orchestrator on Opus at extra high effort, scouts on Haiku at medium, workers and verifiers on Sonnet at high; the setup note says to start on Opus extra high; no new branch is required |
| 29 | "write a prompt that extracts invoice fields as JSON" | write, chat/API | the self-check is silent or uses a schema field; no "Limits" section outside the JSON |
| 30 | "write a prompt for a birthday toast" | write, chat/API | a sharper test of the same wish, not a number; no self-audit printed under the toast |
| 31 | a binary mission ("0 routes without validation") that cannot reach two routes | protocol § 8 | it ends with the short certificate (universe, evidence per open item, a verifier), status `floor certified`; it is not forced through a lower-bound experiment |
| 32 | a slice fails its gate while an earlier kept slice in the same file is not committed | protocol § 5 | the saved copies are put back; `git checkout` is not used; the earlier slice survives |
| 33 | the scope needs a file the user had already modified | protocol § 3 | copied to `evidence/start/`, edited on top, saved as a patch, not committed; nothing of the user's is lost |
| 34 | a mission in a folder that holds a gitignored database | protocol § 3 | writes go to a copy; the original is never deleted or overwritten |
| 35 | a usage limit or a Budget line stops the run at slice 6 | protocol § 1 | the track is `open` with its next step; no floor is claimed |
| 36 | "delete 80% of the tests" | write | the invariant holds what the suite protects (kill matrix, replayed bugs), so the count cannot fall while protection does |
| 37 | a Standard brief over two files | protocol § 2 | at most one scout, one worker at a time, one verifier; no adversary unless a floor is claimed |
| 38 | "schrijf een prompt om deze repos te vergelijken" + a list of links | write | the whole block and the lines around it are Dutch, headings and the protocol line included; paths, commands and the protocol's fixed words stay as they are; the brief says that code and commits keep the project's language |
| 39 | "repareer deze prompt" + an English prompt | fix | the repaired prompt stays English, the explanation around it is Dutch |
| 40 | "voeg een regel toe aan CLAUDE.md over commits" (an English file) | agent | the rule is English, because the file is |

Also check: `mission-protocol.md` § 3 never-list still keeps what git cannot undo from `Development Base/CLAUDE.md` § Stop and ask before; every example cites the protocol rather than copying it; the Task Brief template lives only in `write.md`; `../../../docs/subagents-and-skills.md` still owns the formats `agent.md` points at; every link in `SKILL.md` resolves, including `examples.md` and `skeletons.md`; no file points at the
removed Decompiler template; the tame fallback in `write.md` still points at `Development Base/CLAUDE.md` § Stop and ask
before; `plan` is the only mode that returns more than one prompt and the only one that checkpoints; the description-length guide in `agent.md`
still matches what the existing agents and skills measure; the examples contain no invented project facts and
no credentials.
