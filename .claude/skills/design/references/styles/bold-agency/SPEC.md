# Bold Agency: canonical spec (Brand Guide v1.3)

The house style of **every business project**. It applies, without being named, when the line directly under the title of
the project's `branding/README.md` is `Brand: Bold Agency (Brand Guide v1.3)`. No `Brand:` line means vdWolde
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
| Accent | Ion, the only accent. A service or product page adds its family colour in four small accents only: mark panel, badge and label, icon tiles, the key figure (`brand.json › colour.family_accents`). Never on a button or a link |
| Light | Energy on Demand: the Ion light switches on only for an attention state, in four levels (Rest, Hint, Lit, Live). At rest nothing shines (`brand.json › energy`) |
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
9. States follow Energy on Demand (`brand.json › energy`, pictures in `components/states-*.png`). A card or tile under the
   pointer gets an even Ion edge, a 3 px lift and a faint Ion shadow, in over 120 ms and out over 200 ms (Hint). The Ion button under the pointer takes the
   brighter fill `--energy-button-hover` (its label keeps 4.5:1) and a glow below, with no edge; pressed is darker. The
   chosen card, tile or page carries the two corners in Ion, outside the element (Lit); a tab keeps its Ion underline, a
   chip its Lilac edge. The one featured element of a view gets an even Ion edge with Ion light underneath (Lit). Work in
   progress: the Ion light runs round the edge, one per view, and stands still with reduced motion (Live). Just finished:
   the lower edge holds the light for 4 s and fades out by itself in 600 ms (Lit). A neutral button fills with Raised and its edge gets stronger; pressed takes
   the edge colour as fill. Disabled is neutral in every state, never faded. Energy is always Ion, never a family colour, and never in
   print or a PDF: every screen must work at Rest alone.
   Limits: in WPF a clicked tile does not lift until focus leaves it; a ready element that is new, or hidden and shown again, lights again.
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
| WPF | `wpf/` dictionaries (states: `Brand.Card`, `Brand.Card.Tile`, `Brand.NewDot`) + the kit's static TTFs |
| README / GitHub | the wordmark SVG pair, ink and white |

A project made with `scripts/CreateNewProject.ps1 -Brand BoldAgency` already has all of this.

## Gate

`node contrast-check.mjs --tokens <the project's tokens.css>` (no failing pair) and a screenshot of the finished screen
in both modes and at a narrow width. `node contrast-check.mjs --self-test` also checks the snapshot against the kit.

## Departures

A departure from the guide is recorded in the project's `branding/DESIGN.md` with the reason. The guide wins for the
brand; the web-ui-baseline skill wins for the component library; a named style from the user wins over both.
