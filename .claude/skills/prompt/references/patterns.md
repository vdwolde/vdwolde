# Failure Patterns Reference

45 patterns that waste tokens and cause re-prompts, scoped to Claude Code and Claude chat/API —
the only two targets `/prompt` covers. Read this file when the user pastes a prompt to fix, or a
brief is underperforming and needs diagnosis. Used by `fix` mode (`fix.md`), which shows the top three
changes and why; flag first any fix that would change the user's stated intent.

Trimmed and re-verified from the upstream `prompt-master` taxonomy (see `../LICENSE`). Patterns
tied to specific model versions or to reasoning-native models outside the Claude family were
removed or rewritten version-neutral — nothing here should go stale because a model version
changed.

---

## Task Patterns

| # | Pattern | Before | After |
|---|---|---|---|
| 1 | **Vague task verb** | "help me with my code" | "Refactor `getUserData()` to use async/await and handle null returns" |
| 2 | **Two tasks in one prompt** | "explain AND rewrite this function" | Split: explain first, rewrite second |
| 3 | **No success criteria** | "make it better" | "Done when the function passes existing unit tests and handles null input without throwing" |
| 4 | **Over-permissive agent** | "do whatever it takes" | An Authority section: what is allowed, and a never-list for what git cannot undo. Ambition raises the target, never the permissions |
| 5 | **Emotional task description** | "it's totally broken, fix everything" | "Throws uncaught TypeError on line 43 when `user` is null" |
| 6 | **Build-the-whole-thing** | "build my entire app" | Split into Prompt 1 (scaffold), Prompt 2 (core feature), Prompt 3 (polish) |
| 7 | **Implicit reference** | "now add the other thing we discussed" | Restate the full task — never reference "the thing we discussed" |

---

## Context Patterns

| # | Pattern | Before | After |
|---|---|---|---|
| 8 | **Assumed prior knowledge** | "continue where we left off" | Point at the owning doc (`.claude/DECISIONS.md`, prior turns) instead of assuming it carries forward |
| 9 | **No project context** | "add authentication" | "JWT verify middleware following the pattern in `.claude/STACK.md`; routes in `src/routes/auth.js`" |
| 10 | **Forgotten stack/decision** | New prompt contradicts an established choice | Cite `.claude/DECISIONS.md` or `.claude/STACK.md` rather than re-deciding silently |
| 11 | **Hallucination invite** | "what's the standard way to do X?" | "Use only what you're highly confident is accurate. If uncertain, say so." |
| 12 | **Undefined audience** | "write something for users" | "Non-technical end users, no coding knowledge, reading the in-app help text" |
| 13 | **No mention of prior failures** | (blank) | "Already tried X — it failed because Y. Do not suggest X again." |

---

## Format Patterns

| # | Pattern | Before | After |
|---|---|---|---|
| 14 | **Missing output format** | "explain this concept" | "3 bullet points, each under 20 words, one-sentence summary at top" |
| 15 | **Implicit length** | "write a summary" | "Exactly 3 sentences" |
| 16 | **No point of view where it matters** | "review this plan" | Name the reader or the standard: "as the engineer who will be paged for it". A bare job title adds little; skip the role when the task already fixes the standard |
| 17 | **Vague aesthetic adjectives** | "make it look more professional" | "Monochrome palette, 16px base font, 24px line height, no decorative elements" |

---

## Scope Patterns

| # | Pattern | Before | After |
|---|---|---|---|
| 18 | **No scope boundary** | "fix my app" | "Fix only the login form validation in `src/auth.js`. Touch nothing else." |
| 19 | **No stack constraints** | "build a React component" | "React 18, TypeScript strict, no new dependency, Tailwind only" |
| 20 | **No end condition for an agent** | "build the whole feature" | An explicit end: the target met and verified, or an accepted floor certificate; plus a ledger line after each slice |
| 21 | **No file path for a code edit** | "update the login function" | "Update `handleLogin()` in `src/pages/Login.tsx` only" |
| 22 | **Pasting the whole codebase as context** | Full repo context on every prompt | Scope to the relevant function and file only, point at docs by path for the rest |

---

## Reasoning Patterns

| # | Pattern | Before | After |
|---|---|---|---|
| 23 | **No criteria for a judgment** | "which approach is better?" | "Compare both on cost, risk and time to undo; recommend one and name the fact that would change your mind" |
| 24 | **Redundant thinking scaffolding** | "think step by step" plus a fixed budget on top of Claude's own adaptive thinking | Drop the scaffolding — not a manual step list. For an API target set depth with `effort`; for a chat target with no such control, one plain sentence about how much deliberation the task deserves is enough |
| 25 | **Expecting inter-session memory** | "you already know my project" | Re-provide the relevant context or doc path in every new session |
| 26 | **Rules that contradict each other** | "be concise" and "explain everything in detail" | Keep one, or say which wins and when. Two rules at full strength get followed at random |
| 27 | **No source for a factual task** | "summarize what's true about X" | Give the source and require a quote or link per claim; without a source, "mark each claim you cannot back as [uncertain]" |

---

## Agentic Patterns (Claude Code)

| # | Pattern | Before | After |
|---|---|---|---|
| 28 | **No starting state** | "build me a REST API" | "Empty Node.js project, Express installed, `src/app.js` exists" |
| 29 | **No target state** | "add authentication" | "`src/middleware/auth.js` with JWT verify. `POST /login` and `POST /register` in `src/routes/auth.js`" |
| 30 | **Silent agent** | No progress output requested | "Report one line at each milestone: what was finished, which files, what is next" (a mission reports as its protocol says) |
| 31 | **Unlocked filesystem** | No file restrictions stated | "Only edit files inside `src/`. Do not touch `package.json`, `.env`, or any config file." |
| 32 | **No decision boundary** | Agent decides everything autonomously, or stops to ask at every turn | An Authority section: what is pre-approved, and a short never-list whose leads are parked with their measured gain while the run goes on (`mission-protocol.md` § 3) |
| 33 | **Vague first turn** | "fix the auth bug" — no scope, no files, no criteria | Claude Code reads instructions literally and won't fill in missing context with a guess. Front-load intent, file scope, constraints, and acceptance criteria in the first turn — use the Task Brief in `write.md`. |
| 34 | **Context rot on a long session** | Repeatedly correcting the same session for 60+ turns | New task = new session. Compact when context fills rather than letting corrections stack. Spin off a subagent for file-heavy investigation so it stays out of the main context. |

---

## Ambition Patterns

Checked first by `fix`, and by every mode before delivering (`delusional.md`). The fix for a tame prompt is a
bigger target on the same axis, never a wider scope.

| # | Pattern | Before | After |
|---|---|---|---|
| 35 | **Tame target** | "make it a bit faster", "clean up some dead code" | "100x faster on <measure>, or a certified floor"; "delete 50% of <counted lines>, nothing a user can see changes" |
| 36 | **Ambition without an invariant** | "delete half the codebase" | "...; the characterisation harness shows zero difference. A break counts as zero" |
| 37 | **Scope creep dressed as ambition** | "100x faster and add a cache dashboard" | Same axis only: "100x faster". The dashboard is a separate task |
| 38 | **Self-graded result** | "run the tests and tell me if it worked" | "A different agent re-runs the gates and the benchmark; nobody grades their own work" |
| 39 | **Argued floor** | "if 100x is impossible, explain why" | "Prove it: a measured lower-bound experiment, 95% of the gap attributed, a removal experiment per invariant item, a failed counter-attack" |
| 40 | **Stop on a plateau** | "stop when the gains get small" | "Small gains trigger a floor-certificate attempt, not a stop. No certificate, no stopping" |
| 41 | **Gameable referee** | The run writes or edits the checks that judge it | "The referee is captured from unchanged code in Phase 0, hashed and frozen; a sealed holdout decides anything chosen by optimisation" |
| 42 | **No measured baseline** | "make it 10x faster" with no starting number | "Phase 0: median and spread of 5 runs, with the command and the log path, before any change" |
| 43 | **Noise-blind win** | One run before, one run after | "Median of 5; a gain inside the spread is no gain" |
| 44 | **Mid-run question** | "ask me if you are unsure" in a long run | "Park the decision in the ledger with its measured gain and continue with the next lever" |
| 45 | **Mission without memory** | A multi-session run with no written state | "Keep LEDGER.md after every slice; a fresh session resumes from it alone" |
