# polish — finish it, make it consistent, make the system the best it can be

One continuous pass. State the Design Read once, with its `scope`: **whole app** (default), **named
screens**, or **the diff** (files changed this session, or since a ref: `git diff --name-only <ref>`).
**Contract:** no new routes, screens or features. Missing *states* of an existing feature may be added. A
token value changes only to fix a defect (a failed contrast pair, near-duplicate values). The twenty UX
details in [ux-details.md](ux-details.md) are behaviour of existing features, so they are in scope. If the user asked
only for `audit`, run Phases 1 and 4 plus the look ([verify.md](verify.md)), edit nothing, and return the
findings list.

**Target: 0 defects on every screen, in every state, width and mode, and 10x faster to load and respond.** Not "the worst ones
fixed": the list is empty, or each item left has the decision that blocks it. The speed half counts against the Phase 5
baseline of the production build. What may not move: the look, the features, the wiring and the content. Floor for speed:
the same page with nothing but its own content (one HTML file, its images at display size, no script), measured the same
way; that is the fastest this page can be, so report how close you are to it.

Read `branding/DESIGN.md` first; it owns the system. If it has no fingerprint, infer one
([discover.md](discover.md) § 2), mark it `inferred`, and add it in Phase 9.

**Checkpoints** (SKILL.md § Checkpoints): items `phase-1` … `phase-9`, minus the ones you skip. Phases 1 to 3
are re-entrant (re-run `inventory` and it shows what is left), so a cut there costs only the phase being run.
`save findings` after Phase 4 (and again after Phase 6 if it adds any) with the finding list in the Phase 4
format: it is the long-lived result of the pass, and for an `audit` it is the whole result.

## Phase 1 — Consistency inventory

**Unless this is an `audit`, record the wiring first:** `node ~/.claude/skills/design/tools/design-tools.mjs wiring
<paths in scope> --save <project>/.state/design/wiring-before.json`. It lists every link, field name, handler, test
id, id, form action, script and file, so [verify.md](verify.md) § 2 step 13 can prove at the end that the polish
dropped none of them.

Run `node ~/.claude/skills/design/tools/design-tools.mjs inventory <paths in scope>`. It finds colour,
font-size, radius, shadow, duration and z-index literals outside token definitions (CSS, markup, JS/TS,
XAML, Tailwind arbitrary values), clusters near-duplicate colours, and lists duplicate tokens, unused-token
candidates and similar components. Every result is a **candidate**: read it before acting. The script does
not see XAML `Margin` / `Padding` or ResourceDictionary keys, so Grep those (`Margin="`, `CornerRadius=`,
styles redefined per control). Hundreds of hits are fine: the script already counts and groups them.

## Phase 2 — Normalise

- Replace literals and near-duplicates with the existing token. Add a token only for a value that recurs
  and has no home.
- **Token hygiene:** one naming grammar; two names for one value become one; an unused token is removed
  only after a grep for utility use (a Tailwind `bg-primary` hides `--color-primary`).
- **Make similar elements the same in structure and style:** read each pair the script flagged as similar.
  The same markup shape (all card headers, all form rows, all empty states) becomes one component or one
  style. Fix it once where every caller routes through, rather than in each caller.
- Deleting a file or a component that becomes unused: **ask first.**

## Phase 3 — Harden

Stress each screen in scope with: a 60-character unbroken string, empty / one / 1,000 items, a missing
image, a slow and a failing request, RTL, 200% text zoom, 320px width, nl and en locale formats, very large
numbers, and the minimum window with text that expands 30–40% in translation. Missing or `null` data shows
"n/a", never a plausible zero. Fix what breaks, ordered by the stack CSV's Severity column. **A narrow layout is
a second design, not a squeeze:** a desktop screen scaled into a phone passes the overflow check while its text
becomes unreadable. Crop closer, stack, drop secondary anatomy, keep the action and the result whole, keep text
at its real size (10 px at 320 wide is the floor); `ui-audit.js` at 390 and 320 finds the small text and cut words.

## Phase 4 — Audit

**Your own read first, before any tool,** so the checklists do not become the review. Name the one or two tasks
people come to each screen in scope for. Walk each one as three people: a first-time user; a returning user in a
hurry (one thumb at 390 wide, keyboard only at 1280); and a user with 200% zoom and a screen reader on (the
accessibility snapshot of verify.md § 2 step 3). Note what slows each of them: those notes are the task findings that
rank first (verify.md § 4). Then check the truth: load each data region with its request failing (devtools offline
or a stopped backend) and look for signs.md group D.

**Compare with sibling screens** (after Astryx's review guide, MIT, Meta). For a named screen or a diff, open at least
two other screens of the app that do the same or a nearby job, and note their header, actions, layout, spacing,
density, states and narrow-width behaviour. A difference from them is a finding; a documented app convention
(`branding/DESIGN.md`, the project's docs) is not, even where it differs from generic advice. Cite the sibling or the
doc behind each such finding.

Run [verify.md](verify.md) § 2 (web) or § 3 (desktop). Beyond contrast (4.5:1 text, 3:1 large text and UI
parts), a visible `:focus-visible` and a complete keyboard path, check the WCAG 2.2 AA items: target size
at least 24×24px (2.5.8), focus not hidden behind sticky UI (2.4.11), a non-drag alternative to any drag
(2.5.7), no loss of content at 200% zoom, colour never the only signal, real `<button>` / `<a>` / label
elements, icon-only buttons named, a global reduced-motion rule. On the web also: zoom is never disabled (no
`maximum-scale=1` or `user-scalable=no`); form fields have a visible label (a placeholder is not one), the right
`type` and `autocomplete`, an error next to the field in words, and keep what was typed after an error; filters,
tabs, search and pagination that someone would share live in the URL, and Back returns to the previous view.

**Then walk [ux-details.md](ux-details.md):** decide for each of the twenty whether it fits this app, report every
fitting detail that is missing as a finding in the same format, and (unless this is an `audit`) build them one
at a time with the project's gates after each. Fix what is in scope; log the rest (Phase 9). Use the finding
format of verify.md § 4.

**Then the craft pass.** Run the geometry audit (verify.md § 2 step 10) at each width and in dark mode, read each
candidate against its screenshot, and walk [craft-checks.md](craft-checks.md): the spacing, alignment, type, icon,
colour and hierarchy details, each with the number and the fix, and its § 7, the Unslop sign list
([unslop/signs.md](unslop/signs.md); fixes land in [unslop/passes.md](unslop/passes.md)'s pass order). Report what fits and is wrong in the same
finding format; unless this is an `audit`, fix them (Phase 7 is where the small ones land). `save findings` again
after it. **Whole-app scope, and not an `audit` unless asked:** finish with the fresh-eye review of [review.md](review.md)
on the two or three screens that matter most, and fold its ranked list into the findings. A diff-scope pass or
an audit skips the review and says so.

## Phase 5 — Optimize

- **Web:** measure on a **production build**, never the dev server. Performance comes from traces, **not**
  `lighthouse_audit` (it excludes performance): `performance_start_trace` with a reload,
  `performance_stop_trace`, `performance_analyze_insight`. Do three runs before and three after; report the
  median of each metric (LCP, CLS, INP or the nearest the trace gives) with the raw values. Then fix the
  real cost, the biggest first, measuring again after each, until 10x or the floor of the target: image weight, format and missing dimensions (layout shift), font loading and subsetting,
  render-blocking assets, animation that is not compositor-only (`transform` and `opacity`), icon imports
  that are not tree-shaken, bundle size. **Find the animations by measuring**, not by grep alone:
  [tools/motion-probe.js](../tools/motion-probe.js) (verify.md § 2 step 11) lists every animation it sees,
  with infinite loops and animated layout properties flagged; walk [motion-checks.md](motion-checks.md) for the
  quality of what exists (10 KB: skip it when the probe and `inventory` find nothing that moves).
- **Desktop / no runnable build:** do the static pass in verify.md § 3 (virtualisation, frozen brushes,
  effect cost, layout depth). Any *measured* number is `unavailable`: do not estimate one, and do not
  launch an elevated app to measure it (launching it once to look is allowed: verify.md § 1).

## Phase 6 — Completeness check

The "best it can ever be" test. Output a **table**, component by state: default, hover, focus, active,
disabled, loading (a skeleton, [ux-details.md](ux-details.md) § 1), error, empty, with light / dark parity as an extra column when the app has a dark mode.
One icon style, one density, one radius family, one elevation scale. Add missing *states*, not features. Where
a component animates between states, its row also records the motion checks that apply
([motion-checks.md](motion-checks.md): enters and leaves, changes on itself, holds its anchor).

## Phase 7 — Micro-polish

Last among visual changes, because Phases 3–5 are the likeliest to move things. Alignment to the grid and
spacing rhythm, text beside icons centred on its letters and mixed text sizes on one baseline (craft-checks.md
rules 14 and 61), optical corrections, icon size and stroke
consistency (the numbers are in [craft-checks.md](craft-checks.md): words 12 px inside an edge, title and
subtitle 4 to 6 px of ink apart, outer radius = inner radius + padding, a button 8 to 12 px under its field),
`text-wrap: balance` on headings and `pretty` on paragraphs, tabular numerals for figures, one
date and currency format, truncation with a tooltip, cursor styles, selection colour and scrollbar styling (rules 63 and 64),
`color-scheme` and `theme-color`, and the 404 and error pages.

## Phase 8 — Lock it in (offer; ask first)

A rule the code keeps breaking becomes a check. Offer, at minimum, a line in `.claude/REVIEW.md` ("no
colour literal outside the token file; run `design-tools.mjs inventory`"). A lint rule (stylelint,
an ESLint Tailwind rule) adds a dependency, so ask before adding one.

## Phase 9 — Document

1. Update `branding/DESIGN.md`: the `Read:` line, the final token set (or a link to
   `.claude/instructions/styling.md`), the fingerprint, **Components** (name, variants, states, location),
   **Extending this system** (the recipe an agent follows for a new screen), the Do/Don't table with any
   rule this pass revealed, and a dated changelog line (SKILL.md, changelog rule).
2. Every finding not fixed goes into `.claude/PRODUCT.md`'s known-gaps table with its severity.
3. A recurring pattern extracted into a component is named in DESIGN.md's component section.
4. Every sign the user chose to keep goes under `## Waived` in DESIGN.md (§ Waivers below).

## Waivers

A sign from [unslop/signs.md](unslop/signs.md) may stay when there is a real reason: the brand, a user need, a
platform rule (after Hallmark's waivers on the record, MIT, Together AI). It is then recorded, so the next audit does
not raise it again and nobody mistakes a choice for an accident.

- **Where:** a `## Waived` list in `branding/DESIGN.md`, one line each: `<ID> · <where it applies> · <reason> ·
  <date>`, for example `Q2 · the release list's version · build · date line · the dot separates three facts the
  release notes always show together · 2026-12-11`.
- **The reason is about this product** and names something in it. "Looks fine", "by design", "brand" alone, or a
  reason copied word for word from another waiver, is not a reason: the sign stays a finding.
- **Who decides:** the user. A pass may propose a waiver (in the report's Ask first section); it never writes one
  on its own.
- **What cannot be waived:** the truth signs (D1 to D8), the Critical-on-sight list ([verify.md](verify.md) § 4), and
  any accessibility floor. Those are fixed.
- **A brand choice is not a waiver:** what [unslop/conflicts.md](unslop/conflicts.md) already lists is never a
  finding in a vdWolde project. The same sign waived on three screens is a house rule: propose a line in DESIGN.md's
  Do/Don't table instead.
- An audit reports a waived sign under Waived (verify.md § 4), never under the findings.

## Report

A full polish returns counts, then the gates. An `audit` returns the **ranked findings list** instead
(`path:line — claim — severity — fix`, no preamble, in the order of verify.md § 4), then Ask first, Waived and
Worth keeping, then the scorecard, then the gates.

- Inventory: `<n>` literals found, `<n>` merged into tokens, `<n>` near-duplicate clusters resolved.
- Harden / audit: `<n>` fixed, `<n>` logged (each with severity).
- Gates, each as `pass` / `fail` / `unavailable` / `blocked` with the reason: project quality gate,
  contrast, keyboard path, console, reduced motion, accessibility score, geometry audit, wiring, performance
  before → after (median of 3, raw values).
- Findings in the order to fix them: task, truth, structure and hierarchy, spacing, motion, polish.
- `Looked at:` the counted line (screens, widths, modes, failed requests, each `n of m`), then `Not checked:` what is
  missing from it, and whether the fresh-eye review ran (verify.md § 6).

**The scorecard** (an `audit`, and a whole-app polish before and after; after unslop-anything's report, MIT). Six
dimensions, each 0 to 4, each with its reason: the worst finding in it, or what earned the 4. A score is a summary of
the findings, never a finding of its own, and never a number without its reason.

| Dimension | Asks | 0 | 4 |
|---|---|---|---|
| Task | Can people do what they came for, directly, with nothing in the way and the control where they expect it? | Core task blocked or interrupted | Direct, reachable with one thumb or one Tab |
| Truth | Do the numbers, labels and states say what is so? | A failure shown as empty, invented data | Every number and state real and labelled |
| Platform fit | Real buttons and links, URLs and Back that work, focus, zoom, native controls; on desktop, the OS conventions | Breaks the platform | A fluent user trusts every screen |
| States | Loading, empty, error, offline, pressed, keyboard | Happy path only | Every state designed and reachable |
| Access | Targets, contrast, text scaling, names, order, reduced motion | Unusable with a screen reader or 200% zoom | Named, ordered, scales cleanly |
| Specificity | Does it look like this product, not a template (signs.md groups P and Q)? | Could be any product | Built from this product's content and voice |

Write it as one line: `Score 17/24 · Task 3 · Truth 2 · Platform 3 · States 2 · Access 4 · Specificity 3`. Mark a
dimension judged from code only with `~` (`~2`). Bands: 21 to 24 ready, minor polish; 16 to 20 fix the weak
dimensions; 11 to 15 significant work; 0 to 10 start with Task and Truth.

**Save the audit, and compare on the next one.** Write the report to `<project>/.state/design/audits/<YYYY-MM-DD-HHmm>-<scope>.md`
(local time, 24-hour; scope as a short slug, `home`, `checkout`; never overwrite: add `-2`). When the user asks for a
follow-up ("audit it again", "is it better now"), read the newest audit of the same scope, re-check each earlier
finding on the same screens with the same test, and report each as `resolved`, `partial` or `unresolved` with its
evidence, then the score per dimension as `Truth 2 -> 3`. A new finding is listed as new, never folded into an old one.
The `.state/` folder is gitignored (root `CLAUDE.md` hard rule 14); the known-gaps table stays the durable record.

## Done when

- [ ] `wiring --against` the record of Phase 1 lists nothing missing, or each missing item is named with the
      user's agreement (an `audit` edits nothing and skips this).
- [ ] No literal that should be a token remains, or each is listed with a reason.
- [ ] Similar elements share structure and style.
- [ ] No route, screen or feature was added.
- [ ] Every screen in scope was looked at, or is named under `Not checked`; the counts are in the report.
- [ ] 0 findings left, or each one left names the decision of the user that it waits for. "Low severity" is not a reason.
- [ ] Every unfixed finding is in the known-gaps table.
- [ ] Load and interaction: before, after, the factor, and the floor when it is below 10x (or `unavailable`, with the reason).
- [ ] DESIGN.md matches the code.
