# vdWolde: canonical spec (Brand Guide v1.7)

The owner's brand and the **default house style for every vdWolde project, app, tool and site** (not client sites,
not vdwolde.com). It applies without being named. Liquid Glass (`../liquid-glass/`) is a different, opt-in style and
wins only when the user names it.

**Source of truth: the Development Base's `branding/vdwolde/brand.json`** (machine-readable: every colour, size, rule and file path;
never sample colours from images). The guide itself is the Claude artifact https://claude.ai/artifact/GbdGiKQUbkFCJRBXEudk6P (the PDF is generated from it, so the artifact always wins; if it cannot be read, ask the owner for the new URL or for permission to use the PDF, never fall back silently). `snapshot/brand.json` and
`snapshot/tokens.css` here are version-stamped copies (v1.7, 2026-12-28) for projects and cloud sessions that cannot see
`branding/vdwolde/`; when both exist, `branding/vdwolde/` wins. This file holds no value the guide owns: it says how to apply it.

## Identity

| Item | Value |
| --- | --- |
| One line | Graphite surfaces, one signal colour per app, energy light that hugs the lower edge and shows what the app is doing |
| Modes | **Dark Mode** (default) and **Light Mode** (follows the system). Every app has both |
| Type | **Sora** (names, numbers) + **DM Sans** (everything else) + system monospace for code. Tracking follows the size of Sora (`brand.json › typography.tracking`) |
| Mark | "vdW" in Sora Bold on the six-colour glow; never below 24 px (below that write "By vdWolde") |
| Signal per app | Development Base rainbow · Trash Scraper, Fooocus pink · ThinkTwice orange · Song Snitch amber · Finance Dashboard yellow · Cyber Control lime · Stay Awake green · Website Builder, Agent Builder sky · Computer Cleaner, TV Cleaner violet. A new project starts violet until a colour is chosen. An app that gets a colour of its own takes the next one of `brand.json › colour.free`: teal, then purple; blue last, because it doubles as the info colour |
| Light | Three states, the same in every app: **Rest** (nothing is asked), **Ready** (the app waits for you; the default for a screen with a main action), **Working** (the app is busy). `brand.json › glow`, tokens `--glow-rest`, `--glow-ready`, `--glow-working` |
| Energy tones | Each signal has four: deep, core, luminous, hot (`brand.json › colour.signals.<name>.energy`). A primary button carries the energy fill (`--energy-fill`) with the ink label |
| Rim Light | A 2 px ring whose hue travels round the one element that is working (`brand.json › rim_light`, tokens `--rim-*`) |
| Shapes | Buttons, fields and chips are pills; cards have 24 px corners; menus and toasts 16; windows 12; a shape inside another takes the outer radius minus the gap |

## The rules (brand.json › principles, README § Rules that matter most)

1. One signal per app: the light, the primary action, the active state and the focus line only. Never two signals on a screen. Red is reserved for danger.
2. Graphite does the work: surfaces come from `neutral-*` tokens.
3. Light shows state and is never decoration: one lit surface per level (the window and, inside it, at most one card or control), on its lower edge. In the lowest 15% of a lit surface use primary text only and keep the last 20 px free of text. The Rim Light turns only on the one element that is working.
4. Contrast 4.5:1 for text and 3:1 for rings and strokes. Coloured text: light shade in Dark Mode, deep shade in Light Mode (amber, yellow and lime: their text shade; violet labelled fills: `#8269FF`). Focus: one line of 2 px in the text shade of the mode, light in Dark Mode and deep in Light Mode (`--signal-ring`). A signal fill always carries the ink label. Run `node contrast-check.mjs`.
5. Type from the scale in `tokens.css`; money and counts that must line up use Sora tabular figures (DM Sans has none); a negative amount reads `-€ 3,00`; body text 14 px or more.
6. Icons are copied from `icons/<slug>/`, never redrawn, recoloured or cropped. Squircle for macOS/Android, circle for avatars, `<slug>-small.svg` under 32 px.
7. Status always shows an icon and a word.
8. Writing: Title Case for names and titles, sentence case for buttons, labels and messages; buttons start with a verb; no exclamation marks; UK English; one language per app (Dutch only for Finance Dashboard).
9. Accessibility: a visible 2 px focus line, keyboard access, 32 px targets (40 px main action), both modes; reduced motion keeps a 120 ms fade, and the Rim Light stays lit without turning.

States (`brand.json › states`): hover adds light, so a signal fill gets brighter (26% white over the energy fill, flat colour `--signal-hover`) and glows; pressed takes the
light away, so the fill goes flat (`--signal-pressed`) and the button sinks in. A neutral
control takes `--state-hover` (with a lighter edge) and `--state-pressed`, a field takes `--field-hover` with the same lighter edge (not while it is focused, invalid or read-only), selected is `--selected-tint` of the signal plus a 1 px ring-colour edge, disabled is neutral
and never an opacity. The credit link: muted text, on hover the text colour with an underline.

Motion tokens: 120 / 200 / 300 ms, enter `cubic-bezier(0.2, 0.8, 0.2, 1)`, leave `cubic-bezier(0.4, 0, 1, 1)`.
Radii: controls and chips pill (on a WPF `Border`: half the height, not 999), cards and tiles 24, menus and toasts 16, windows 12; nested: the outer radius minus the gap, at least 8. Spacing 4 8 12 16 24 32 48. Hairline 1 px edges; elevation by lightness, no drop shadows.

## How to apply it, by stack

| Stack | Use |
| --- | --- |
| Any, to find the recipe | [anywhere.md](anywhere.md) |
| Web (vanilla, Vite, Next, Tailwind + shadcn) | `web/vdwolde.css` + `branding/vdwolde/tokens/tokens.css` + `branding/vdwolde/fonts/*` |
| WPF / WinForms tray | `wpf/` dictionaries + static TTFs |
| Gradio (Fooocus) | [gradio.md](gradio.md) |
| Android TV | static TTFs as `res/font`, tokens as `colors.xml` (anywhere.md) |
| README / GitHub | `branding/vdwolde/github/readme/*`, `scripts/BrandAssets.mjs`, `scripts/SyncBranding.ps1` |

## The parts

Every part follows the guide of the version above. The kit (`branding/vdwolde/`) owns the values; these parts apply them.

| Part | What it is |
| --- | --- |
| `web/vdwolde.css` | plain HTML: `vdw-lit-page` (+ `data-glow`), `vdw-lit`, `vdw-working`, buttons, fields, cards |
| `templates/archetypes/*/…/brand/theme.css` + `shadcn.css` | shadcn/ui on Base UI: the look of `web/vdwolde.css` through shadcn components, with the same class names |
| `wpf/` + `templates/archetypes/dotnet-wpf/` | WPF: the control and window styles, the signal files, `HighContrast.xaml`, and `Infrastructure/Energy.cs` (light by state and the Rim Light) |
| `snapshot/`, `scripts/BrandAssets.mjs` | the copy of the kit for this skill, and the pictures and icons |

## Gate

`node contrast-check.mjs` (0 failing pairs; one accepted deviation, the Light Mode control edge on the light ground, is listed in the script) and a screenshot of the finished
screen in both modes compared with `branding/vdwolde/components/*` (the guide has no app screens since 1.4).

## Departures that are part of the brand

Finance Dashboard is Dutch. ThinkTwice follows the standard type again since 1.7.
Anything else that departs is recorded in the project's `branding/DESIGN.md` with the reason.
