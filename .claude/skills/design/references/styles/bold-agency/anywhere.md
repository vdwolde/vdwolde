# Bold Agency anywhere: per-stack recipes

Read one section, not the file. Values: `tokens.css` and `brand.json` (kit `branding/bold-agency/`, else `snapshot/` here).
In a project without the kit, copy fonts and logos from the Development Base; say so if you cannot reach it.
Copy files as they are, never edit a copy.

## Web, vanilla CSS or Vite

1. Copy the kit's `tokens/tokens.css`, the folders `fonts/plus-jakarta-sans/`, `fonts/inter/` and `fonts/ibm-plex-mono/`
   (stylesheet, `OFL.txt`, `web/`) and `logo/app-icon/favicon.ico` into the project, and this skill's `web/bold-agency.css`.
2. Load them in this order: the three font stylesheets, `tokens.css`, `bold-agency.css`, then the app's own CSS. Leave
   out an italic face only together with its `@font-face` block.
3. The tokens follow the system (Dark Mode unless it asks for light). A theme switch sets `data-theme="light"` or `"dark"`
   on `<html>` before first paint; an app that also uses a `.dark` class sets both.
4. Use `.ba-primary` on the one main action, one `.ba-frame` per view, `.ba-label`, `.ba-number` and `.ba-glow` for their
   roles. Colours come from the variables, never from a literal.

## Tailwind v4 + shadcn on Base UI

Keep the preset of the `web-ui-baseline` skill. Then, in one brand file imported after the app's global CSS:
`@import "./tokens.css"; @import "./bold-agency.css"; @import "./shadcn.css";` (`web/shadcn.css` maps the preset's tokens
onto the guide's, squares every corner and puts Ion on the default button). Load the three fonts, and point
`--font-sans` at the body font and `--font-heading` at the display font. So the default button is the main action:
give every other button the `outline`, `secondary` or `ghost` variant. In the guide `--muted` is secondary text:
`shadcn.css` turns it into shadcn's fill from `<body>` down, so your own CSS uses `--text-muted` for text.

## WPF

1. Copy `wpf/Brand.Dark.xaml`, `wpf/Brand.Light.xaml` and `wpf/BrandParts.xaml` into `Themes/`, and the kit's
   `fonts/*/static/*.ttf` into `Assets/Fonts/` as `<Resource>`, each family's `OFL.txt` as `OFL-<family>.txt`.
2. Merge `Brand.Dark.xaml`, then `BrandParts.xaml`, in `App.xaml`; swap the first one for Light Mode at startup.
3. Use `{DynamicResource Brand.*}`, `Brand.Button.Primary` for the one main action, `Brand.Button` for the rest, and
   `FocusVisualStyle="{StaticResource Brand.FocusVisual}"` on every other control you can focus.
4. A frame is two `Border` elements at top right and bottom left, painted with `Brand.Ion`, flush against the element.

## README

The header is the WM1 wordmark, not a banner: a `<picture>` with `bold-agency-wm1-white.svg` for dark and
`bold-agency-wm1-ink.svg` for light, both copied from `logo/wordmark/` into `branding/readme/`. The footer is one line:
`Design by Bold Agency`, linked to https://boldagency.nl/.
