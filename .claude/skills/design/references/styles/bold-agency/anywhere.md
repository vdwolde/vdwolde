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
5. States use the energy classes, and only for the state they name: `.ba-hint` (hover on a card), `.ba-frame.ba-selected`
   (the chosen item), `.ba-featured` (one per view), `.ba-working` (work in progress, one per view), `.ba-ready` (just
   finished; its light fades out by itself after 4 s) and `.ba-new` (unread dot, three rings). At rest an element carries
   none of them. A disabled element does not answer the pointer.

## Tailwind v4 + shadcn on Base UI

Keep the preset of the `web-ui-baseline` skill. Then, in one brand file imported after the app's global CSS:
`@import "./tokens.css"; @import "./bold-agency.css"; @import "./shadcn.css";` (`web/shadcn.css` maps the preset's tokens
onto the guide's, squares every corner and puts Ion on the default button). Load the three fonts, and point
`--font-sans` at the body font and `--font-heading` at the display font. So the default button is the main action:
give every other button the `outline`, `secondary` or `ghost` variant. In the guide `--muted` is secondary text:
`shadcn.css` turns it into shadcn's fill from `<body>` down, so your own CSS uses `--text-muted` for text.
The energy classes above work on a `Card`. A card inside a link gets the hover state by itself: make the link a block
(`<a className="block">`), so that its focus corners fit.

## WPF

1. Copy `wpf/Brand.Dark.xaml`, `wpf/Brand.Light.xaml`, `wpf/HighContrast.xaml` and `wpf/BrandParts.xaml` into `Themes/`, and the kit's
   `fonts/*/static/*.ttf` into `Assets/Fonts/` as `<Resource>`, each family's `OFL.txt` as `OFL-<family>.txt`.
2. Merge `Brand.Dark.xaml`, then `BrandParts.xaml`, in `App.xaml`; `Infrastructure/AppTheme.cs` of the WPF template swaps the first one while the app runs and adds `HighContrast.xaml` last for a contrast theme.
3. Use `{DynamicResource Brand.*}`, `Brand.Button.Primary` for the one main action, `Brand.Button` for the rest, and
   `FocusVisualStyle="{StaticResource Brand.FocusVisual}"` on every other control you can focus.
4. A frame is two `Border` elements at top right and bottom left, painted with `Brand.Ion`, flush against the element.
5. The energy states (`brand.json › energy.states`) are ready parts; with no state nothing shines:
   - A card is a `ContentControl` with `Brand.Card`. Its `Tag` sets the state: `Featured`, `Working` or `Ready` (also
     `Selected`). `Tag="{Binding State}"` works with a string or an enum of those names.
   - A card you can click is a `Button`, `ToggleButton` or `RadioButton` with `Brand.Card.Tile`: hover, focus corners, and
     the Selected corners while it is checked (or `Tag="Selected"`).
   - `Brand.Button.Primary` has its hover and pressed state. A `Control` with `Brand.NewDot` is the unread dot: show it only
     while something is unread, with a word beside it.
   - A tile with keyboard focus does not lift. Ready fades out by itself after 4 s. Without Windows animations nothing lifts,
     draws, turns or pings. Leave a margin around a card (16 px or more): the light and the corners fall outside it.
   - Limits: a clicked tile does not lift until focus leaves it; a new card with `Tag="Ready"` lights again.
6. The kit has no pill token. A round part (switch rail, status dot) gets half its height as `CornerRadius`: a value such as 999 draws an ellipse on a WPF `Border`.

## README

The header is the WM1 wordmark: a `<picture>` with `bold-agency-wm1-white.svg` for dark and `bold-agency-wm1-ink.svg` for
light, both copied from `logo/wordmark/` into `branding/readme/`. The footer is one line: `Design by Bold Agency`, linked to
https://boldagency.nl/. A new project starts with this.

An app that is listed in the Development Base's `scripts/BrandApps.json` gets pictures instead: `scripts/SyncBranding.ps1`
renders a banner (WM1, the app name and its tagline on Ground), a divider and a footer with the credit into
`branding/readme/`. Use those five files as they are; do not draw a banner yourself.
