---
name: web-ui-baseline
description: "Standing UI stack for every React web project on this machine: Tailwind CSS v4 + shadcn/ui on Base UI, the shadcn preset, tokens, dark mode, cn(), shadcn init gotchas. Use when: starting a React web project, running npx shadcn, adding shadcn components, theming, dark mode, Tailwind or Base UI question."
---

# Web UI baseline

Moved out of the root `Development Base/CLAUDE.md` on 2026-10-16 to keep that file lean; the root file keeps
the one-line rule (hard rule 13) and a stub.

Every React web project on this machine builds its UI on **Tailwind CSS v4 +
shadcn/ui on Base UI** — not Radix, not React Aria, and not a hand-rolled component layer per
project. This is a standing decision, not a per-project choice each new build re-argues; the
shadcn dependency set below is pre-justified under root CLAUDE.md § Minimal dependencies' "justify every added
dependency in one sentence" rule by this section existing.

- **Base:** `base` (Base UI), matching the one headless library already in use on this machine
  (`projects/Website Builder/app/modules/website-cloner/`). Never Radix, never React Aria — `asChild`
  is a Radix-only prop; Base UI composes via a `render` prop instead (`shadcn.csv` rows 59/68).
- **Base UI habits:** a link that looks like a button is `<a className={buttonVariants()}>`, never
  `<Button render={<a />}>` (Base UI gives that link the role and the keys of a button). A `<Button>` or trigger that renders
  a `<div>` or a `<span>` takes `nativeButton={false}`. `<Select>` needs `items` (value to label) on its root, or the closed field shows the raw value.
  `<ToggleGroup>` and `<Accordion>` allow one choice until you set `multiple`; their value is always an array.
- **Provisioning:** `npx shadcn@latest init --preset b7ClRmdZS` (or `add <component>` /
  `apply --preset b7ClRmdZS` on an existing project). `npx` is the provider — it runs inside the
  already-trusted `node.exe` process, which is why Defender ASR does not
  block it as a never-seen binary (root CLAUDE.md § Windows dev-machine hygiene). Not yarn/pnpm/bun: none of the three is installed on this machine (verified
  2026-09-22).
- **Tokens:** shadcn's own flat `:root`/`.dark` oklch set, applied as-is. This replaced the
  `nextjs-web` archetype's three-tier `--raw-*` → semantic → `@theme inline` grammar, which is
  retired — a deliberate decision, not a partial migration; don't reintroduce the three-tier
  naming in a new token.
- **Dark mode:** shadcn's `@custom-variant dark (&:is(.dark *))` class variant, driven by a small
  hand-written no-flash inline script (`localStorage` ?? `prefers-color-scheme`) plus a toggle —
  never the `next-themes` package (zero installs of it anywhere on this machine; root CLAUDE.md § Minimal
  dependencies' preference for the smallest thing that works applies here too).
- **Animation exception:** `tw-animate-css` is permitted specifically for shadcn/Base UI
  primitive enter/exit states (`data-open:animate-in`, `data-closed:animate-out`, etc.) even in a
  project whose own hard rules otherwise ban animation libraries (e.g. `nextjs-web`'s hard rule
  #1, amended 2026-09-22 with this exact carve-out). All page and content motion in that archetype
  still goes through its own animation engine (`@react-spring/web` / `spring-text-engine`) —
  the exception covers only the overlay/primitive layer shadcn ships.
- **`cn()`:** the official first-party `cn` npm package (`shadcn-ui/cn`, MIT) — a compiled
  drop-in for `clsx` + `tailwind-merge`. Newer `shadcn` CLI versions install this instead of the
  older two-package pattern; don't add `clsx`/`tailwind-merge` back manually. Check that the installed package
  is `shadcn-ui/cn`: an unrelated `cn@0.4.0` got installed once (Finance Dashboard, ADR-031).
- **`shadcn` stays a dependency,** not only a CLI: the stylesheet has `@import "shadcn/tailwind.css";`. Do not remove it
  to clear an `npm audit` finding that arrives only through it; record the finding (as Song Snitch's
  `.claude/PRODUCT.md` does).
- **Versions (2026-12-23):** Song Snitch pins `shadcn` 4.24.1 and `vite` 8.3.8 (8.3.5's dev server has a critical
  advisory, GHSA-p4f5-76q4-ffq7). Start a new project at least there. `npm` writes `^` ranges for what `shadcn add`
  installs: pin them exactly (root CLAUDE.md § Security defaults).
- **Long text** (a policy, an article, CMS or markdown output): `<article className="typeset max-w-[48ch]">` around plain HTML.
  Copy `src/app/typeset.css` from the `nextjs-web` archetype and import it after Tailwind; never style each tag by hand.
- **Content scan:** Tailwind v4 reads class names from the whole project, docs included. Write
  `@import "tailwindcss" source(none);` and name the code folders with `@source` (paths relative to the
  stylesheet). With it, Song Snitch's CSS went from 56 to 34 kB (262368a).
- **Preset identity:** `b7ClRmdZS` decodes to style `luma`, base color/theme/chart color `mist`
  (a neutral cool grey, oklch), icon library `lucide`, font `inter`, radius `default`. The preset supplies the token
  structure only: its colours and its fonts are replaced by the project's brand (the `Brand:` line under the title of
  `branding/README.md`; no line means vdWolde), both modes; see the `nextjs-web` archetype's `src/app/brand/theme.css`
  and `~/.claude/skills/design/references/styles/<vdwolde|bold-agency>/anywhere.md`. Only a
  project that both guides except (a client site) keeps `mist` as its start, and `/design` then re-themes it from its
  own 192-palette catalog.
- **Shapes: the brand guide wins over the preset** (owner, 2026-12-25). Radius, border, control height and focus come from
  the guide, not from `luma` (a borderless field, a soft halo as focus). They live in one file,
  `brand/shadcn.css`, that `brand/theme.css` imports; the generated `components/ui/` files stay as shadcn ships them. Both
  React archetypes have it for vdWolde (pill controls 40 px high, 24 px cards, 16 px menus, one 2 px focus line, the
  energy fill on the primary button; `theme.css` draws the glow by state and the Rim Light); the Bold Agency one is
  `~/.claude/skills/design/references/styles/bold-agency/web/shadcn.css`. In the vdWolde file a rule that only adds sits
  in `@layer components`, so a utility of yours wins; a rule that replaces a preset class sits in `@layer brand` and
  names that class, so it lets go when `cn()` drops it. A utility with a variant in front (`sm:px-10`) on such a property
  needs `!`. The rules find a Button and a Toggle by their `group/button` and `group/toggle` class (a trigger or a link
  has another `data-slot`), the rest by `data-slot`: after `shadcn add` or a preset update, check that the classes are
  still there, and add a rule for a new component that has a shape of its own.
- **A Vite (non-Next) project needs a `@/*` path alias** (the `node-ts-tool` archetype has it; another scaffold may
  not): in the root `tsconfig.json`, and where the root only references `tsconfig.app.json` (the standard Vite
  project-references shape), in **both**. The shadcn CLI's alias detection only reads the root file — if the alias
  exists only in `tsconfig.app.json`, the CLI still
  proceeds but silently writes generated files into a literal `@\` folder instead of `src/`
  (confirmed on Windows, 2026-09-22). Duplicate the `paths` entry at the root.
- **Never add `baseUrl` alongside `paths`** in a project on TypeScript 7+ — `baseUrl` is a hard
  parse error there (`TS5102: Option 'baseUrl' has been removed`). `paths` alone is sufficient
  with `moduleResolution: "bundler"`, and works identically on older TypeScript too.
- **Never run `shadcn init` directly against an existing, populated stylesheet.** Confirmed
  2026-09-22: the CLI merges into an existing `:root` block rather than replacing it, and can
  silently collide on a shared variable name (e.g. an app's own `--border`/`--accent` got
  overwritten in place while sibling variables referencing the old value were left inconsistent).
  Generate the clean token block in a scratch project first, then hand-merge it into a real
  project with existing styles.

## Platform features around the components

shadcn/Base UI owns the overlay and control primitives (dialog, popover, menu, select, tooltip, tabs): never
swap one for a native `<dialog>` or `popover`, and never hand-roll one. Everything around them is the web
platform's job, and the rules for it live in `~/.claude/agents/references/modern-web.md` (read it before writing
markup, CSS or client-side JS; not loaded up front): form constraints and `:user-invalid` instead of a
validation library for basic rules, `autocomplete`/`inputmode` on every field, LCP image priority, `@layer` and
`:has()` instead of JS class toggles, `color-scheme` kept in step with the `.dark` class, reduced motion, and the
browser-support rule (Baseline Widely available needs no fallback; anything newer ships with the fallback that
file names). The same file applies unchanged to a non-React web project, where its overlay recipes
(`<dialog>`, `popover`) are the primitive.

## Done when

- [ ] `npm run build` and the typecheck pass after the last component was added (four states, root CLAUDE.md § Testing
      philosophy).
- [ ] No import of `@radix-ui/*`, `react-aria*`, `next-themes`, `clsx` or `tailwind-merge` in the project's own source.
- [ ] No literal `@\` folder next to `src/`, and the `@/*` alias is in the root `tsconfig.json`.
- [ ] Both modes were looked at: the brand's colours, fonts and shapes apply, not the preset's (`mist`; Bold Agency sets its
      body text in Inter itself), the saved choice survives a reload, and the first paint does not flash the other mode.
- [ ] The stylesheet has the preset's `:root` and `.dark` blocks and at most one brand override file or block after them,
      as in the `nextjs-web` archetype (`brand/theme.css` with its imports); no variable is defined twice in one block.

**Rejected:** keeping the `nextjs-web` archetype's three-tier token grammar and layering shadcn's
roles on top of it as Tier 2 (rejected — two token systems doing the same job is the opposite of
the simplicity ladder, and every `shadcn add` afterward would need manual re-mapping forever);
Radix as the base (rejected — this machine has zero direct Radix dependencies today; Base UI is
already what's here); `next-themes` for dark-mode state (rejected — a ~10-line inline script is
the smaller dependency footprint for a problem that small, per root CLAUDE.md § Minimal dependencies).
