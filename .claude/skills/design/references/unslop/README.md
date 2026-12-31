# Unslop, harvested

Turns vibecoded, AI-looking UI into a designed interface: an audit list of the signs, nine fix passes in a fixed
order, and the rule that the chrome stays quiet so one or two moments of content carry the colour. Read on demand,
never up front: by `/design` `create`, `improve` and `polish` ([../../SKILL.md](../../SKILL.md) § Step 3), by the
design reviewer ([../review.md](../review.md), [../craft-checks.md](../craft-checks.md) § 7) and by the `/code`
design lens (`~/.claude/agents/references/lenses/design.md` § UI slop). Pointed to from every UI archetype and from
root `CLAUDE.md` § Web UI baseline.

**The project's brand guide (vdWolde or Bold Agency) wins over every rule here** (root `CLAUDE.md` § Brand). Read [conflicts.md](conflicts.md)
before applying any value in a project of either brand.

| File | Holds | Read when |
|---|---|---|
| [signs.md](signs.md) | Every sign with an ID, a ripgrep pattern to find it, the fix and the brand note | Auditing or reviewing UI |
| [passes.md](passes.md) | Run order, direction, the nine passes (spacing, colour, icons, copy, type, layout, details, visuals, motion), "do not", checklist | Fixing |
| [conflicts.md](conflicts.md) | Each clash with the Brand Guide and why the brand wins | Before any fix in a branded project |
| [tokens.md](tokens.md) | Unslop's default values | Only in a project with no brand and no tokens |
| [visuals.md](visuals.md) | Choosing, generating and placing a visual | Visuals pass |
| [effects.md](effects.md) | Glyph, halftone, dither, duotone treatments | A visual that needs one |
| [refs.md](refs.md), `refs/` | Three finished screens, two more described | Visuals pass; a reviewer needing a picture of the target |
| [rtl.md](rtl.md) | Right-to-left rules | A screen in Arabic, Persian, Urdu or Hebrew |
| [story.md](story.md) | The before-to-after video | Only when the user asks for one |

Tools: `design-tools.mjs snapshot` (save a live page as one HTML file plus a screenshot) and `design-tools.mjs
story` (render the video), both in [../../tools/](../../tools/design-tools.mjs).

## Source and credit

**unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir), <https://heydamir.design/unslop>), who started
the Unslopping series on X. Upstream: <https://github.com/heydamir/unslop>. Licence: **CC BY 4.0**
(<https://creativecommons.org/licenses/by/4.0/>), which allows copying and adapting, including commercially, with
credit, a link to the licence and an indication of changes. That indication is the list below. Harvested
2026-11-15 from the Claude Code plugin `unslop@heydamir`, cache hash **`620163eedb35`**.

Repairs taken over on 2026-12-30 from upstream commit **`86c7e48a902b3ebab404a79489efdf16ae068773`**:

- `snapshot` inlines local style sheets. It keeps the part after `#` of an SVG address and follows `<base>`. It reads
  `url()` with brackets and quotes, and it says when a path is wrong.
- `story` splits words per grapheme. Each render has its own frames folder. It serves `.mjs` and `.json` with their
  types, and it accepts `>` in a meta value.
- [story.md](story.md) guards step 0.

Our own changes, not upstream's:

- The glyph ramp in [effects.md](effects.md) starts with the space. Upstream has `".:17408$%"` there.
- `snapshot` gives each style sheet its own `<style>`. An `@import` stays a link, and the output lists it.
- `snapshot` escapes a `</style>` that it finds in a sheet. `story` works in a folder with `%` in its name.

## What changed

- **Split and re-homed.** The plugin's `SKILL.md` became [passes.md](passes.md) (process, direction, passes,
  checklist) and [story.md](story.md) (video). The skill's own frontmatter and trigger words went to `/design`'s
  description; there is no separate `/unslop` skill.
- **Brand overlay.** Every rule a brand guide owns is marked and resolved in [conflicts.md](conflicts.md);
  [passes.md](passes.md) and [signs.md](signs.md) carry a pointer at each clash. Direction is reduced to Product,
  Moments and Signature in a branded project. A branded project is at most "light slop" (polish only what the audit found).
- **signs.md:** rewritten as tables; each sign got an ID (C1 … P4), a ripgrep "Find it" pattern or an audit check,
  and a brand note. Detection lives in the design reviewer through these patterns, not in a script.
- **tokens.md:** a header limits it to projects with no brand. Values unchanged.
- **visuals.md:** "Generate it" names this machine's tools and makes paid generation a stop. Otherwise unchanged.
- **effects.md:** the default glyph ramp changed (above). **rtl.md:** unchanged apart from the footer.
- **refs.md:** three of five images copied; the other two described in words with an upstream link.
- **Scripts:** ported into `design-tools.mjs` (see the fold table). Paths and install commands changed to this
  machine's: Playwright and ffmpeg from the base's `.state/npm-global`; output into the project's `.state/unslop/`.
- **Dropped:** the Codex/Antigravity install notes, `agents/openai.yaml` (a Codex manifest), the "hire the
  unslopper" section, and the plugin's own tests (their cases moved into `design-tools.mjs --self-test`).

## Fold table

| Plugin file | Status | Where, or why not |
|---|---|---|
| `skills/unslop/SKILL.md` | Folded | [passes.md](passes.md), [story.md](story.md); trigger words in `../../SKILL.md` |
| `references/signs.md` | Folded | [signs.md](signs.md) |
| `references/tokens.md` | Folded | [tokens.md](tokens.md), brand overrides in [conflicts.md](conflicts.md) |
| `references/visuals.md` | Folded | [visuals.md](visuals.md) |
| `references/effects.md` | Folded | [effects.md](effects.md) |
| `references/refs.md` | Folded | [refs.md](refs.md) |
| `references/rtl.md` | Folded | [rtl.md](rtl.md) |
| `refs/unslop-dashboard-after.webp`, `refs/unslop-hero-after.webp`, `refs/story-dashboard-frames.webp` | Folded | `refs/` (486 KB together) |
| `refs/beacon-engraving.webp` (569 KB), `refs/meadow-3d.webp` (287 KB) | Not folded | 66% of the image weight, vendored into every project repo by the toolkit sync; their lesson is in [refs.md](refs.md) in words with the upstream link |
| `scripts/snapshot.mjs` | Folded | `design-tools.mjs snapshot` |
| `scripts/story.mjs` | Folded | `design-tools.mjs story` |
| `scripts/story-path.mjs` | Folded | `resolveStoryFile` and the file types in `design-tools.mjs`, covered by the self-test |
| `scripts/story-letters.mjs` | Folded | `letterPieces` in `design-tools.mjs`, covered by the self-test |
| `test/*.test.mjs` | Folded | Their cases in `design-tools.mjs --self-test` (the symlink case runs only where the OS allows symlinks) |
| `examples/dashboard.html`, `hero.html`, `store.html`, `assets/blob.webp` | Not folded | Deliberately sloppy practice screens; upstream keeps them. Not needed to run the passes |
| `agents/openai.yaml` | Not folded | Codex manifest; this machine uses Claude Code only |
| `README.md`, `CITATION.cff`, `LICENSE`, `.claude-plugin/*` | Not folded | Install and packaging; the credit and licence link are in this file |

## Second harvest

Harvested 2026-12-11 from three MIT-licensed packages, read from their published tarballs and never run. MIT allows
use and change with the copyright notice kept; no file or passage was copied, every idea below is restated in our own
words and re-implemented, so the notices are recorded here as credit.

- **Hallmark** 2.0.0, `nutlope/hallmark` on GitHub, © 2026 Hallmark contributors, MIT.
- **unslop-anything** 3.5.0 on npm, © Erkam Yaman, MIT. It credits `idnd` (MIT) for its fix ladder.
- **@astryxdesign/cli** 0.7.22 on npm, © Meta Platforms, Inc., MIT.

| Idea | From | Where it lives now | What changed |
|---|---|---|---|
| Record links, fields, handlers, test ids before an edit; check after | Hallmark | `design-tools.mjs wiring`; improve, polish, overhaul; [../verify.md](../verify.md) § 2 step 13 | Our own scanner, also reads XAML; a missing item is exit code 2 |
| Truth signs (group D) | unslop-anything | [signs.md](signs.md) D1–D8 | Written as patterns; Critical; never waivable |
| Quiet-default signs (group Q, L10–L13, V6, V7, M6) | Hallmark, unslop-anything | [signs.md](signs.md) | Brand notes added; X8 in [conflicts.md](conflicts.md) still decides labels |
| Rank task and truth above looks | unslop-anything | [../verify.md](../verify.md) § 4 | Mapped to our severities |
| Container ladder, records as rows, control sizes | Astryx | [../craft-checks.md](../craft-checks.md) rules 52–59 | Numbers set to the vdWolde grid |
| Unnamed control, wrapping label, crowded heading, card soup, nested card, mixed controls | Hallmark gates, Astryx | `tools/ui-audit.js` | Re-implemented as geometry checks; candidates, not verdicts |
| Reviewer's first word, what the old did better, what must not dilute | Hallmark | [../review.md](../review.md) | Max 8 findings; `ship` replaces `nothing` |
| Fix ladder, remove before adding | unslop-anything (idnd) | [passes.md](passes.md) § Rules of every fix | Combined with the nine passes |
| Waivers, scorecard, saved audits | Hallmark, unslop-anything | [../polish.md](../polish.md) | A waiver needs the owner; 3 waivers make a house rule |
| A direction as a material | Hallmark theme format | [../directions.md](../directions.md) § Direction as a material | Fields kept, theme files and fonts not taken; a house style skips it |

Not taken: Hallmark's 50 themes and pictures, its random layout draws, its image generation and lint hook;
unslop-anything's scorer and default ramp; the Astryx CLI and component set.

## Third harvest

Harvested 2026-12-22: signs K10, K11 and M7 in [signs.md](signs.md) are adapted from `charles-unslop` by Charles Liu
(<https://github.com/LemonFace0309/charles-skills>), **CC BY 4.0** (<https://creativecommons.org/licenses/by/4.0/>),
itself adapted from unslop. Changes: rewritten as table rows, each with an ID, a search pattern and our own wording.
