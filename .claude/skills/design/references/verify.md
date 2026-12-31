# verify — look at it, audit it, report the gates

Read by the last phase of create, improve and polish, and by polish's audit. Scale it to the mode:
create looks at the first screen, then every key screen; improve looks at what changed; polish looks at
everything in scope. overhaul does not use this file (the canvas review is its verification).

The helper: `node ~/.claude/skills/design/tools/design-tools.mjs <command>`. If `node` is not found,
prepend `C:\Program Files\nodejs` to PATH (root `CLAUDE.md` § Windows dev-machine hygiene).

## 1. Can I look?

| Surface | How |
|---|---|
| Web, dev server already running | Use it. |
| Web, not running, start command documented (README, `CLAUDE.md`, launcher) | Start it in the background on loopback, never elevated. Wait until it answers. Stop it when done. |
| Web, neither | Gate `unavailable`: say why, and ask the user for a screenshot. |
| WPF / WinUI / Avalonia | Tests and a static read first. Launch the app only for what they cannot show, if the project's `CLAUDE.md` does not forbid it: run `dotnet <App>.dll` (ASR blocks new binaries), elevated only if the app needs it, capture the default and the minimum window size, note the DPI, close the instance you started, and do not repeat it without a reason. In the app, only look: never press a control that changes the machine. If you cannot launch or capture it, ask for a screenshot. |
| Tray, CLI, email, deck | Ask for a screenshot or the output. |

## 2. The look, web (chrome-devtools)

**Look first, read later.** Take the screenshots, write down what you see, and only then open the output of a tool: a list of
findings decides where the eye goes.

1. `navigate_page`, then per key screen: `emulate` viewport `390x844x3,mobile,touch`, then `resize_page`
   to 768 and 1280 wide, and to each breakpoint of the project and 1 px below it (a layout breaks at its edges);
   `take_screenshot` each. Look for overflow, clipped or wrapped-badly text,
   misaligned rows, a focal point that is missing, anything the Design Read would not say.
2. `list_console_messages`: every error and warning is a finding.
3. `take_snapshot` (accessibility tree): unnamed buttons and links, skipped heading levels, missing
   landmarks, inputs without a label.
4. If the app has a dark mode: `emulate` `colorScheme` dark, screenshot again, then reset to `auto`.
5. Keyboard: `press_key` Tab repeatedly with a snapshot every few presses. Every interactive element is
   reachable, shows a visible focus, there is no trap, and the order matches the visual order.
6. **Rendered contrast** (do not eyeball it). `evaluate_script` with `sourcePath` set to
   [tools/contrast-probe.js](../tools/contrast-probe.js) (format "function"), then pass the pairs to
   `design-tools.mjs contrast <fg> <bg> ...`. Large text is 24px+, or 18.66px+ at weight 700+;
   it needs 3:1, everything else 4.5:1. A pair whose `bg` is `image` cannot be computed: say so and judge
   it by eye. Alpha is ignored, so composite a translucent colour first.
   A page at rest is half the answer: hover, focus, selected, disabled and error change the colours. Put the element in that
   state (`hover`, `press_key` Tab, an invalid submit) and probe again.

7. **Reduced motion:** `emulate` with `prefersReducedMotion: reduce` (the tool takes it; pass every other
   setting in the same call, because each call replaces all emulation), reload, screenshot, and trigger one
   animated interaction: the result must still show, only without the movement (brand: a 120 ms fade).
   Then check the source: `evaluate_script` over `document.styleSheets` for a `prefers-reduced-motion`
   rule that zeroes `animation` and `transition`, plus a grep for animation written outside it. Reset to
   `auto`. Report what was checked.
8. **Accessibility score:** `lighthouse_audit` (`mode: navigation`) covers accessibility, SEO and best
   practices. It **excludes performance**; for performance see polish Phase 5 (`performance_start_trace`).
9. **UX details** ([ux-details.md](ux-details.md)), in the same session: on the `390x844x3,mobile,touch`
   emulation check that fixed bars clear the notch and home indicator (`env(safe-area-inset-*)` in the
   stylesheet, `viewport-fit=cover` in the head) and that targets measure 44 px on touch and 24 px on any
   pointer (the `hit-target` check of step 10); press Ctrl+K and a
   single-key shortcut while a text field has focus (the shortcut must not fire); trigger a reversible delete and
   confirm an Undo toast appears inside an `aria-live` region; in step 7's grep also look for
   `::view-transition` rules under `prefers-reduced-motion`.
10. **Geometry audit** ([tools/ui-audit.js](../tools/ui-audit.js)): `evaluate_script` with `sourcePath` set to the
    absolute path of `~/.claude/skills/design/tools/ui-audit.js` (build it from `%USERPROFILE%`, never a
    hard-coded user folder), once at 390, 768 and 1280 and once more in dark mode. It returns candidates
    for about 39 defects: text jammed against a card or screen edge (`viewport-edge`), uneven padding and insets,
    clipped or cut text, text that another element covers (`covered-text`), an image that did not load
    (`broken-image`), text touching a neighbour, edges 1 to 3 px out of line, title and subtitle too tight, fat and loose rows,
    mixed icon sets, emoji icons, clipped glyphs, targets under 24 px, text under 10 px, a heading without
    `text-wrap: balance`, a control with no accessible name (`unnamed-control`), a button or nav label that wraps
    (`label-wrap`), controls of different heights in one row (`mixed-controls`), a heading closer to what precedes it
    than to what it heads (`crowded-head`), four or more records each in its own card (`card-soup`), a framed card
    inside a framed card (`nested-card`), and more. **Each is a candidate**: screenshot it and read the selector's code before
    you report it, then rate it with [craft-checks.md](craft-checks.md), which says what each one means and
    how to fix it (15 KB: read it only when the audit returned candidates, and only the rules for the checks that fired). `inconclusive: true`, or a `scanned` block near zero (a canvas, an iframe-only page), makes
    the gate `unavailable`, not `pass`. It does not enter iframes or shadow roots; say so in the report.
11. **Motion** (only when the screen animates): [motion-checks.md](motion-checks.md) with
    [tools/motion-probe.js](../tools/motion-probe.js): list the running animations (infinite loops, layout
    properties animated), then sample one interaction frame by frame for jumps, drift and anchor drift. Run it once
    more with `emulate` `cpuThrottlingRate: 4`.
12. **Forced colours and contrast preference:** `emulate` `forcedColors: active` (the web form of Windows High
    Contrast) and `prefersContrast: more`, one screenshot each: text, borders and focus rings stay visible and
    no meaning is lost (an icon-only state, a colour-only badge). Reset to `auto`. On a page that draws with WebGL,
    also look once without WebGL. That snippet and the slow clock for react-spring motion are in
    [motion-checks.md](motion-checks.md) § Before the page loads.
13. **Wiring** (every mode that edited an existing screen): `design-tools.mjs wiring <the same paths> --against
    <project>/.state/design/wiring-before.json`, the record the playbook saved before its first edit. Exit code 2
    lists each link, field name, handler, test id, id, form action, script or file that is gone. Restore each one,
    or name it in the report with the user's agreement to drop it; never drop one silently. The scan is static:
    wiring built in plain JS (`addEventListener`, a router config) is not seen, so name that in `Not checked`.
    No record saved before the edit makes the gate `unavailable`, never `pass`.
14. **The other engine** (a public site): every tool above drives Chrome, and every browser on an iPhone is WebKit. If the project
    has Playwright with `webkit` installed, open each key page once at 390 px and compare it with the Chrome shot; if not, the
    gate is `unavailable`. Look at blur and masks, `100vh` against `100dvh`, a video that must start by itself (`muted` and
    `playsinline`), date and select fields, and a field under 16 px (the phone zooms in on it).
15. **Uncomfortable sizes** (a public site, or a screen whose content the user types): 320 px wide, a phone on its side (844x390), the page at
    200% zoom, and texts 40% longer with one image missing. Nothing is cut off, covered or pushed out of view.

## 3. The look, desktop (screenshot plus XAML)

Contrast of the `ResourceDictionary` colour pairs with the script; no hard-coded colour where a
`SystemColors` key is needed (high contrast); `AutomationProperties.Name` on icon-only controls; a logical
`TabIndex` / focus order and a visible `FocusVisualStyle`; clipping at DPI 100 / 125 / 150 / 200 and at the
minimum window size; `TextTrimming` plus a `ToolTip` on truncated text. Static performance (no running
app needed): list controls virtualised, brushes `Freeze()`d, no `DropShadowEffect` on large or animated
areas, shallow layout nesting (the Performance rows of the stack CSV).

Geometry has no script on desktop, so Grep the XAML for what `ui-audit.js` finds on the web
([craft-checks.md](craft-checks.md) names each): an asymmetric `Padding` on a bordered control (uneven
padding), `Margin` / `Padding` literals off the project's spacing scale, a nested `CornerRadius` that is not
the outer radius minus the padding, icon boxes of mixed sizes, `FontSize` under 12, text with no `Margin` from
a neighbouring box. Keep the platform's own conventions (title bar, accelerators, the OS control behaviour) and
never draw platform chrome from memory: ask for a screenshot of the real thing. The wiring check of § 2 step 13
reads XAML too (`Click`, `Command`, `x:Name`, `AutomationProperties.AutomationId`): run it the same way.

## 4. Finding format

One line each, grouped by severity, no preamble: `path:line — claim — Critical | High | Medium | Low — fix`.
Take the severity from the matching row of the stack CSV or `ux-guidelines.csv` when there is one;
otherwise Critical = blocks a task, gives wrong information, or fails a contrast or keyboard floor, High =
visibly broken in a common case, Medium = inconsistent or rough, Low = taste. Cite only lines you read. Say
`nothing found` rather than guess. A finding from the geometry audit cites its selector in place of
`path:line` until you have found the source line.

**Critical on sight.** These are Critical the moment you see one, whatever a tool says, and one is enough to
make the verdict "not ready": a control with no accessible name or no visible focus; a control a pointer reaches
and a keyboard does not, or a key that acts with no visible result; content clipped at 320 px wide, at 200% zoom
or at the largest text size, or a sticky bar that covers the focused field; meaning carried by colour alone; a
destructive action with neither undo nor confirmation; an error with no way to recover, or a truncated value with
no way to read it whole; a failed request shown as an empty state, a zero or a total, or a form that says it
succeeded when nothing was sent (signs.md group D).

**Rank by what users lose, then by what they see.** Within a severity, list in this order, which is also the order
to fix in: (1) **task**: the one or two jobs people come to the screen for take extra steps, are blocked by a
popup, a promo or an AI panel, or their control moved, vanished or does nothing; (2) **truth**: a number, label or
state that is not so (signs.md group D); (3) structure and hierarchy; (4) spacing; (5) motion; (6) polish.
Users leave over the first two far more than over a gradient (unslop-anything's study of 5 million app-store
reviews: about a third of low ratings say "it's broken", 2% name AI or the look).

**Keep the list readable.** Report one root cause once, with its count and its locations, never ten lines for one
token. Keep Low short: past eight, list the top eight and give the count of the rest. A screen that is healthy gets
a short report that says so; a report that invents problems to fill its sections is its own kind of slop.

**An audit report adds three short sections** after the findings, each left out when empty: **Ask first** (a fix
that would move a frequently used control, change the navigation, the visual identity or a URL: propose it, never
apply it unasked), **Waived** (each sign kept on the record, [polish.md](polish.md) § Waivers, with its reason)
and **Worth keeping** (what already works and must survive the fixes; at least one line, so the fix pass knows what
not to dilute).

## 5. Gates

Report each as `pass`, `fail`, `unavailable` or `blocked`, with the reason for the last two. A gate that
could not run did not pass. Typical gates: the project quality gate (`.claude/REVIEW.md`), contrast,
keyboard path, console clean, reduced motion, accessibility score, geometry audit, wiring (§ 2 step 13, any
pass that edited an existing screen), performance (polish only).
Two rules from the audit: a tool that returned candidates and no verdict does not make a gate `pass`; and a
finding is never cleared by hiding, removing or suppressing the thing it points at (a `overflow: hidden`
over clipped text, a deleted label). Look again: either it is wrong and gets fixed, or it is right and you
record the frame and why it stands.

## 6. Hand over

End every report with a `Not checked:` line: the states, widths, modes (dark, forced colours), interactions and
screens you did not look at, and what the tools covered against what you looked at yourself. A clean tool
result is not approval; it says only that its checks found nothing.

**Count it, do not describe it.** List the screens in scope first (routes, windows or menus, from the code and not
from memory), then give each number with its total: `Looked at: 7 of 12 screens · widths 390, 768, 1280 · light and
dark on 3 of 7 · failed request on 2 of 5 data regions`. Then name what is missing. "Most screens" hides the five
nobody opened. A whole-app verdict ("ready", a scorecard total) needs every screen in the count; with fewer, the
verdict is for the screens you looked at, and it says so. The line goes in the report and, when a
mode writes it, in the changelog line (SKILL.md, changelog rule); no separate handover file.

Each kind of evidence proves only part of the picture (after Astryx's review guide, MIT, Meta). A claim outside
what its evidence can prove is written `not verified`, never as a finding and never as a pass:

| Evidence | Proves | Cannot prove |
|---|---|---|
| Source only | What the code says: tokens, literals, markup, wiring, handlers | How it renders, wraps, scales or moves; that an asset loads; contrast on a real background |
| A screenshot | What that one state looks like at that size and mode | Which code made it; any other state, width or mode; interaction |
| The live page with the tools | Geometry, contrast, names, focus path, motion at the widths you ran | Real data, other roles, a slow network, a real device |
| Project gates (build, typecheck, tests) | That the code still builds and its tests still pass | That the screen is any good |

When you reviewed from code only, mark each visual claim `~` (estimated) and say so in the Reviewed line.
