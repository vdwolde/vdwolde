# Bold Agency: canonical spec (Brand Guide v1.2)

The house style of **every business project**. It applies, without being named, when the line directly under the title of
the project's `branding/README.md` is `Brand: Bold Agency (Brand Guide v1.2)`. No `Brand:` line means vdWolde
(`../vdwolde/`). Liquid Glass (`../liquid-glass/`) stays opt-in and wins only when the user names it.

**Source of truth: the Development Base's `branding/bold-agency/brand.json`** (every colour, size, rule and file path; never
sample colours from images). The guide itself is the Claude artifact https://claude.ai/artifact/BiKRRNda6oyie5nihaH3fP;
if it and a copy differ, the guide wins. Never fall back silently: if you need the guide and cannot read it, ask the owner.
`snapshot/brand.json` and `snapshot/tokens.css` here are copies for projects and cloud sessions that cannot see
`branding/bold-agency/`; when both exist, `branding/bold-agency/` wins. This file holds no value the guide owns: it says how to apply it.

## Identity

| Item | Value |
| --- | --- |
| One line | An invisible block between two glass panels: square, calm, one gradient |
| Modes | **Dark Mode** (default) and **Light Mode** (follows the system). Every screen has both |
| Type | Plus Jakarta Sans (headings, buttons, numbers) + Inter (everything read) + IBM Plex Mono (code) |
| Accent | Ion, the only accent. A service or product page adds its own family colour (`brand.json › colour.family`) |
| Frame | Icon as a Frame: full (brand moments) or two corners (interface). The focus ring is the two corners |
| Wordmark | The master SVG only, never retyped (`branding/bold-agency/logo/wordmark/`) |

## The rules

1. Ion carries the one main action of a view. Everything else stays neutral.
2. One frame per view, flush against the element; the inside is never tinted.
3. Square corners. Only the app icon, avatars, status dots and switch knobs are round.
4. Flat surfaces with a hairline edge; only overlays float.
5. Ground for work, Whisper for long reading, Glow for a hero or cover. Glass only on Ion, a photo or a texture, never
   behind text without a fill.
6. Type from the scale in `tokens.css`; numbers that must line up use tabular figures. Labels are small capitals.
7. Status always shows an icon and a word. Family colours never stand in for status colours.
8. Every control shows the focus corners; keyboard, both modes and reduced motion all work, at the minimum sizes of
   `brand.json › accessibility`. A 36 px button keeps its look inside a 44 px hit area.
9. States: Ion gets darker on hover and when pressed (a lighter Ion drops the label under 4.5:1). A neutral button fills with
   Raised and its edge gets stronger; pressed takes the edge colour as fill. Disabled is neutral, never faded. The active
   page and the active row of a menu carry the 2 px corners.
10. Writing: `brand.json › writing` (Title Case for names, sentence case for buttons, buttons start with a verb, no hype,
   no exclamation marks). A client's site or app is signed `Design by Bold Agency`, linked to https://boldagency.nl/; an
   internal project's README has that line once.
11. Company details come from `brand.json › contact`. Only `[IBAN]` is unknown: keep the placeholder.

The Instrument Serif exception (one word in a large headline) needs `branding/bold-agency/fonts/instrument-serif/`:
new projects do not ship it, copy the folder when a headline uses it.

## How to apply it, by stack

| Stack | Use |
| --- | --- |
| Any, to find the recipe | [anywhere.md](anywhere.md) |
| Web (vanilla, Vite) | `tokens.css` + font folders + `web/bold-agency.css` |
| Tailwind v4 + shadcn on Base UI | the same, then `web/shadcn.css` |
| WPF | `wpf/` dictionaries + the kit's static TTFs |
| README / GitHub | the wordmark SVG pair, ink and white |

A project made with `scripts/CreateNewProject.ps1 -Brand BoldAgency` already has all of this.

## Gate

`node contrast-check.mjs --tokens <the project's tokens.css>` (no failing pair) and a screenshot of the finished screen
in both modes and at a narrow width. `node contrast-check.mjs --self-test` also checks the snapshot against the kit.

## Departures

A departure from the guide is recorded in the project's `branding/DESIGN.md` with the reason. The guide wins for the
brand; the web-ui-baseline skill wins for the component library; a named style from the user wins over both.
