# Conflicts with the brand guides

Which brand a project has: the `Brand:` line under the title of its `branding/README.md`; no line means vdWolde. The
text and the first table are for vdWolde; [Bold Agency](#bold-agency) has its own table.

Unslop is written for a product with no brand, or a weak one, and tells the agent to invent a direction. A vdWolde
project already has one: the Brand Guide v1.7 (`branding/vdwolde/brand.json`, applied through
[../styles/vdwolde/SPEC.md](../styles/vdwolde/SPEC.md)). Root `CLAUDE.md` § Brand makes it win over every Unslop
rule. This file lists each place they disagree, so neither an audit nor a fix pass "unslops" the brand away.

Unslop itself agrees: "If the product already has a real brand ... keep it and build the direction around it." What
follows is that rule, made specific. Where a project is not on the brand (a client site from Website Builder's
template, a vendored template, a frozen work project), these rows do not apply and Unslop's own values in
[tokens.md](tokens.md) are the starting point.

| ID | Unslop says | The brand says | What to do | Why the brand wins |
|---|---|---|---|---|
| X1 | Remove hue gradients, radial colour washes and glows (C1, C3, C4); nothing loops (M1) | Light shows state (rule 3): energy light on the lower edge of one surface per level (Rest, Ready, Working), the energy fill on a primary button with a glow on hover, and the Rim Light turning on the one element that is working | Keep those four. Flag light that shows no state, a second lit surface on one level, a second turning ring, an energy fill on anything but a primary action, a switch that is on or a checked box, and any other gradient or glow: those break rule 3 and Unslop alike | It is the signature of every vdWolde app; Unslop's own "Signature" slot is already filled by it |
| X2 | Remove coloured glows (C3) | The "vdW" mark sits on the six-colour glow | The mark is never a finding. Any other glow is | The mark is a copied kit asset (rule 6) |
| X3 | Redraw a slop logo flat: wordmark or one solid glyph (K8, K9) | Icons are copied from `branding/vdwolde/icons/<slug>/`, never redrawn, recoloured or cropped (rule 6) | Replace a non-kit logo with the kit icon. Never redraw the kit icon | One identity across every app |
| X4 | Direction: invent Character and World, tint the neutrals toward the world, take the accent from it | Graphite surfaces, one fixed signal colour per app (`brand.json`), Dark Mode and Light Mode | Write only Product, Moments and Signature ([passes.md](passes.md) § Direction). Character, World, ramp and accent are given | The palette is the brand; a per-product tint would make every app look different |
| X5 | One accent, used rarely; on dark the primary button may be off-white | One signal: the light, the primary action, the active state and the focus line, never two on a screen; red only for danger (rule 1) | The primary action uses the signal. The rest of Unslop's accent discipline (few percent of the screen, neutral chart steps) applies as written | Rule 1 fixes where the signal goes; Unslop only says how little |
| X6 | Its own spacing scale (4 … 128), radii (controls 8 to 10, cards 12 to 16, pill nowhere), easing `cubic-bezier(0.22, 1, 0.36, 1)`, durations 120 to 500 ms, light-mode shadows | Spacing 4 8 12 16 24 32 48; radii controls 8, windows 12, cards and tiles 14, chips pill; 120 / 200 / 300 ms, enter `cubic-bezier(0.2, 0.8, 0.2, 1)`, leave `cubic-bezier(0.4, 0, 1, 1)`; elevation by lightness, no drop shadows | Use the brand tokens from `tokens.css`. A value off the brand scale is the S1 finding; the fix lands on the brand scale, not Unslop's | Tokens are owned by the guide; a project never edits its copy of one |
| X7 | Weights 400 to 500, 600 at most; no 700+ (T1) | Sora for names and numbers, DM Sans for everything else, on the brand type scale; the mark is Sora Bold | Use the weights the brand scale names. Flag 800/900 only where the scale does not name them | The type scale is the guide's |
| X8 | Sentence case everywhere (T2) | Title Case for names and titles; sentence case for buttons, labels and messages; buttons start with a verb; UK English; Dutch only in Finance Dashboard (rule 8) | Uppercase tracked labels are still a finding; the fix is sentence case for labels and Title Case for names and titles, at the brand's `--type-ui` (600, tracking 0). The guide says the same since v1.3 (Label role in sentence case). Its own component sheets still show an uppercase tracked overline ("DARK MODE"): that is the guide's presentation, not a pattern for apps (owner's decision, 2026-11-15) | Rule 8 is the brand's writing standard |
| X9 | Pick a type family for the character; any mono for figures; `tabular-nums` | Sora tabular figures for money and counts that line up (DM Sans has none); a negative amount reads `-€ 3,00` (rule 5) | Never swap the families. Figures that align go in Sora with tabular numerals | `tabular-nums` on DM Sans does nothing; the brand already chose |
| X10 | Categories that need colour get a small status dot (I1, Icons pass) | Status always shows an icon and a word (rule 7) | A dot alone is not enough: icon plus word | Accessibility: colour is never the only signal |
| X11 | Visuals pass: generate a hero scene with an image tool | Not in the guide; root `CLAUDE.md` § Stop and ask before covers paid generation | Ask before any paid generation; most vdWolde apps are apps, where Unslop itself says no generated image is needed | Cost and the owner's say |
| X12 | Focus: "a visible focus ring" | 2 px signal focus ring (deep shade in Light Mode) with a gap, 32 px targets (40 px main action), reduced motion keeps a 120 ms fade (rule 9) | Use the brand's ring and target sizes | Rule 9 is stricter |
| X13 | Contrast: text on the accent 4.5:1 | 4.5:1 text, 3:1 rings and strokes; light shade of a coloured text in Dark Mode, deep shade in Light Mode; amber, yellow and lime use their text shade (rule 4) | Run `contrast-check.mjs` (styles/vdwolde) and `design-tools.mjs contrast` | Rule 4 names the shades per mode |

**What does not conflict, and so applies in full to a vdWolde app:** the audit itself; every copy rule except casing;
the spacing disciplines (same thing, same size; grouping; alignment; density), only on the brand scale; one bright
element, quiet chrome; chart hierarchy and one highlight per chart; stat cards are numbers; nested radius maths; no
`transition-all`, no `hover:scale`, no looping motion; the template check.

A fix that would break a row above is a stop: ask before making it (root `CLAUDE.md` § Brand). A departure the
owner approves is recorded in the project's `branding/DESIGN.md` with the reason (SPEC.md § Departures).

## Bold Agency

For a project marked `Brand: Bold Agency` these rows replace the table above. Source:
[../styles/bold-agency/SPEC.md](../styles/bold-agency/SPEC.md) and `branding/bold-agency/brand.json`. Unslop's other rules
apply in full.

| Subject | Unslop says | The brand says | Keep | Still a finding |
|---|---|---|---|---|
| Gradient | No gradient buttons, rims or gradient words | Ion is the only accent: the main action, frames, one word or number in a headline | Ion used once per view | A second Ion accent, or a gradient that is not Ion |
| Glass | No glassmorphism | Glass panels in the mark and on a glass card over Ion, a photo or a texture, with a fill behind text | The guide's glass | Glass on a flat ground, or text on clear glass |
| Glow | Remove colour washes and glows | Glow is the hero and cover background; Whisper is for long reading | Those two, on the page background | A glow on a card, a button or a shadow |
| Square corners | Controls 8 to 10 px, cards 12 to 16 px | Square everywhere; app icon, avatars, status dots and switch knobs are round | Radius 0 | A rounded button, field, card, image or dialog |
| Weight 800 | No 700 and up | Headlines and numbers are Plus Jakarta Sans 800, titles 700 or 800 | The type scale | 800 on body text or controls |
| Capitals in labels | Uppercase tracked labels are a tell | The Label step is small capitals with tracking: kickers, table heads, tags | The Label step | Capitals on buttons, headings or sentences |
| Casing | Sentence case everywhere (T2) | Title Case for names and titles; sentence case for buttons, labels and messages (`brand.json › writing`) | Both cases, each in its place | Title Case on a button, label or message |
| Direction | Invent Character and World, tint the neutrals, take the accent from it (X4) | Palette, type, Ground and Ion are given | Only Product, Moments and Signature | A new accent, tint or type family |
| Logo | Redraw a slop logo flat (K8, K9) | The master SVG in `branding/bold-agency/logo/`, never retyped | The kit file | A redrawn, retyped or recoloured mark |
| Scales and motion | Its own spacing, type, easing and duration values | `tokens.css` and `brand.json` own them | The tokens | A value off the Bold Agency scale |
| Focus | A visible focus ring | The corners of Icon as a Frame, flush against the element | The corners | A ring in their place, or corners with a gap |
| Status | A small status dot | A status always shows an icon and a word | Icon plus word | A dot or a colour alone |

---

Adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Changes: see [README.md](README.md).
