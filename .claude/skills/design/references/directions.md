# Directions — how to pick design directions that really differ

Used by `create` (3 candidates in text) and `overhaul` (3 options built out). The failure this file
prevents: three "options" that are one idea in three colours.

## Seed first

Run discover.md § 4 (product-type lookup) before choosing anything. Its `Primary Style Recommendation`
and `Color Palette Focus` are the **conventional** direction for the category. Its `Anti_Patterns` apply to
every direction. It is a seed, not truth.

## The five axes

Pick one value per axis for each direction, from the catalog or the list below, never from memory.

| # | Axis | Where the values come from |
|---|---|---|
| 1 | **Style** | An `active` row of `styles.csv`. Two styles differ only if they share **at most one term in `Keywords`** *and* differ in `Complexity` (Low / Medium / High) where the catalog allows it. Different `Style Category` alone proves nothing, because every row has its own name. `Era/Origin` is a tie-break only: 16 of the 50 active rows are "2020s Modern". Check the row's `Do Not Use For`, and its Light/Dark Mode columns against the app's light/dark decision. |
| 2 | **Type pairing** | A `typography.csv` row. Directions need different `Category` (Sans + Sans, Serif + Sans, Display + Sans, Mono + Sans, …) and, inside Sans + Sans, a different heading font. |
| 3 | **Colour strategy** | One of: monochrome + one accent · duotone · saturated multi-hue · dark-first with light accents · soft/pastel. Take real values from the `colors.csv` row nearest the product type, then adjust with `design-tools.mjs`. That file has one palette per product type, so it is a starting point, not a family. |
| 4 | **Layout archetype** | **Apps:** sidebar app · top-nav app · command-palette first · master-detail (list + pane) · dashboard grid · single-flow wizard · canvas / workbench · tray + popup (desktop). **Sites:** a `landing.csv` `Pattern Name`. (`app-interface.csv` is mobile guidelines, not layouts.) Different structure, not different spacing. |
| 5 | **Motion tier** | Subtle / Standard / Complex from `motion.csv`. |

## The rule

Any two directions must differ on **at least 4 of the 5 axes.** Print the matrix as a table
*before* designing anything, and check the rule pairwise. If two rows are too close, replace one;
do not nudge it.

## A principled spread (guideline, not a rule)

When nothing else points the other way, make one direction **conventional for the category** (the seed),
one **adjacent** (a secondary style from `products.csv`, a different layout), and one **against the grain**
(deliberately unlike what competitors in this category do, still passing every constraint). Label each so
the user knows what they are choosing between: familiar, a step away, or a bet.

## Ban list

- The lazy trio: "dark technical", "editorial serif", "playful rounded". Use them only if the Design
  Read really points there, and never all three at once.
- Everything in `SKILL.md` Step 3, and the product type's `Anti_Patterns`.
- A direction the constraints rule out. The Design Read's quiet constraints (accessibility-first,
  regulated, public-sector) apply to **all** directions. A direction may be bold; it may not fail
  contrast or ignore the audience.

## Two tests before you keep a direction

- **The trade test.** Cover the name. If someone can guess the look from the trade alone (navy and a serif for a law firm), it is the
  category's look, not this product's. Then ask it again of your way out: the plain opposite of the category is just as easy to guess.
- **The sister test.** Hold the first screen next to the last three things you made. If they could be sisters, it is your habit.

What the user names (a colour, a face, a style, an era) wins over both tests and over the ban list: say what it costs, then do it
well. Light or dark follows from who reads it, where and in which light, never from the trade; the house brands owe both.

## Stack limits

- Web on shadcn: every direction must be expressible as shadcn tokens on Base UI.
- WPF/WinUI/Avalonia: no web-only effects (backdrop blur, mix-blend, scroll-driven CSS). Check
  `stacks/wpf.csv` before promising one.

## Direction as a material

Learned from Hallmark's theme files (MIT, see [unslop/README.md](unslop/README.md) § Second harvest). A direction
says what the page is **made of**, never what it contains: no section order, no hero shape, no component the
page must include, no rule about space. Layout stays with the playbook and the craft checks, the same for
every direction. Write each direction as this block before any code:

| Field | What to write |
|---|---|
| `paper` | band (`light` above 85 % L, `mid` 30–85, `dark` below 30), then the L and hue of the page surface |
| `display` | the class (roman serif, high-contrast serif, slab, grotesk, heavy grotesk, geometric, rounded, condensed, mono, pixel, handwritten), then the face |
| `accent` | band (`warm` 10–60°, `cool` 200–300°, `neutral` below 0.05 chroma, or a named hue), then the hue |
| `posture` | how much colour the page carries: `restrained` (one signal), `committed` (the accent owns some bands), `full-palette` (several hues with roles), `drenched` (the accent is the surface) |
| `material` | one line: paper, ink, faces, surface, signal. Materials only, never objects |
| `photo` | the one treatment every photograph takes: natural, warm, muted, mono, duotone of two tokens, or a tint |

Then, in this order: **tokens** in OKLCH (paper 1–3, ink 1–2, muted, rule, accent, accent-ink, focus, the font
tokens, card radius, pill radius, hairline, card shadow, display tracking and weight); **type** (display and body
with weights, tracking, case and leading; labels in the body face a step smaller, sentence case, untracked);
**surfaces** (4–6 lines: where rules run, radius, depth, which bands, how photographs are framed, the texture
budget); **range** (3–4 lines: what the material makes without a photograph, such as a figure in the display
face, a table drawn in rules, the accent as a band that holds a form); **controls** (the button pair, links,
inputs, where the accent may sit); **motion** (speed, easing, what may move); **voice** (one line); **do-nots**
(3–5 failure modes of this material, not a repeat of a general rule).

Rules that come with it:

- **Inspiration, never a copy.** For recurring moves of strong product design systems read
  [library/design-systems.md](library/design-systems.md) first (Development Base only, not in a vendored copy).
- **Two directions differ in at least two of** `paper`, `display`, `accent` and `posture`, on top of § The rule.
  Hue alone is not a difference.
- **The calibrated contradictions.** These are the generated look unless the material itself is the reason:
  cream paper + high-contrast serif + terracotta accent; mono labels on a material that is not mono; tracked
  capitals on labels, tags or controls; one coloured or bold word in a heading; middle-dot meta and arrow
  suffixes; an italic display as decoration; glow and radial halos on dark; near-black with one neon colour; a newspaper of
  hairlines with mono captions; flat colour with hard offset shadows; warm light against blue shade. A direction that wants one says so in
  its `material` line, or it does not have it.
- **Every value is a token.** Durations, easings, colours and space in the build hint come from the token block,
  never a raw number or a named colour.
- **Fonts are self-hosted.** `next/font` or local files, never a font CDN link in the page; check each face's
  licence (OFL or the foundry's own) before it goes into a build.
- **A house style replaces this step.** vdWolde and Liquid Glass are fixed materials already; this block is for
  projects with no house style (client sites, the Website Builder `builds/`).

## What each direction gets

A two-to-three word name, the five axis values, the material block (§ Direction as a material), its label (familiar / a step away / a bet), one sentence
on who it is right for, and two costs: **what you give up** by choosing it, and **what it costs to apply**
(for an existing app: how many components and literals change, any new dependency, the risk; take the
counts from the overhaul baseline). A direction missing either cost is not finished.
