# vdWolde anywhere: per-stack recipes

Read [SPEC.md](SPEC.md) first. Values come from `branding/vdwolde/brand.json` (or `snapshot/` when that is not reachable).
Verify every recipe by building and screenshotting both modes; nothing here is verified by being written down.

## Web, vanilla CSS or Vite

1. Copy `branding/vdwolde/fonts/sora/` and `branding/vdwolde/fonts/dm-sans/` (the css, `web/*-latin-*.woff2`, `OFL.txt`) into the project; link both css files.
2. Copy `branding/vdwolde/tokens/tokens.css` and `web/vdwolde.css` (this folder); load tokens before vdwolde.css.
3. `<html data-signal="<colour>">`; `<body class="vdw-backlight vdw-glow-middle">` (the one backlight). Optional `data-mode` when the app has its own switch.
4. Use the component classes of vdwolde.css: `.vdw-button` (`-primary`, `-ghost`, `-lg`, `-sm`), `.vdw-field`, `.vdw-card`, `.vdw-badge` (`-ok`, `-warn`, `-danger`, `-info`), `.vdw-empty`, `.vdw-skeleton`, `.vdw-credit`. Build the rest from `var(--surface)`, `var(--text)`, `var(--edge)`, `var(--signal)`, `var(--signal-text)`; radii `var(--radius-*)`; motion `var(--duration-*)` and `var(--ease-enter)`.
5. Focus ring, reduced motion and tabular figures are in vdwolde.css; do not remove `:focus-visible`.
6. Favicon: `branding/vdwolde/icons/<slug>/<slug>.ico` and the SVG; apple-touch and PWA icons from `scripts/BrandAssets.mjs` (the project's `.state/branding/<slug>/`).

## Tailwind v4 + shadcn on Base UI

Keep the shadcn preset's token structure and map the semantic tokens onto the guide (`templates/archetypes/nextjs-web/src/app/brand/theme.css`): `--background` = ground, `--card` = surface, `--primary` = the signal UI fill with `--on-signal` text on it, `--ring` = signal in Dark Mode and its deep shade in Light Mode, `--accent` = the neutral hover, `--border` = edge, `--input` = control edge. Fonts through `next/font/local` (Next) or the css imports (Vite). Never `shadcn init` over an existing stylesheet (web-ui-baseline skill).

## WPF

1. Copy `wpf/VdWolde.Dark.xaml`, `VdWolde.Light.xaml`, `HighContrast.xaml`, `BrandParts.xaml` and `wpf/signals/Signal.<Colour>.<Mode>.xaml` into `Themes/`; static TTFs from `branding/vdwolde/fonts/*/static/` into `Assets/Fonts/` as `Resource`.
2. Merge in `App.xaml` in this order: neutrals, signal, parts. Copy `Infrastructure/AppTheme.cs` from `templates/archetypes/dotnet-wpf/`: it swaps every `*.Dark.xaml` entry with its Light twin while the app runs, adds `HighContrast.xaml` last for a contrast theme, and makes the title bar buttons work.
3. Use `{DynamicResource VdW.*}`. `VdW.Window` (or `.Low`, `.High`) draws the title bar, the backlight and the edge light; `VdW.Window.Dialog` has no glow. A window with its own frame puts `VdW.Backlight<Low|Middle|High>` on the root surface plus a 3 px `Border` with `VdW.EdgeLight<...>` at the bottom edge.
4. Text styles `VdW.Text.*`; focus `VdW.FocusVisual`; controls `VdW.Button.*`, `VdW.TextBox`, `VdW.CheckBox`, `VdW.RadioButton`, `VdW.Switch`, `VdW.ComboBox`, `VdW.ScrollBar`, `VdW.ToolTip`, `VdW.Card`, `VdW.Link`; fonts "Sora" and "DM Sans" resolve through the pack URI in BrandParts (probe-verified with static files; compiled XAML only).
5. Icon: `<ApplicationIcon>` and window `Icon` from `branding/vdwolde/icons/<slug>/<slug>.ico`; `branding/launcher.ico`.
6. A pill (chip, bar, scroll thumb): write half the height as `CornerRadius`. `VdW.RadiusPill` (999) draws an ellipse on a WPF `Border`; it stays only for apps that use it.

## WinForms tray

Menu renderer: subclass `ToolStripProfessionalRenderer` with a `ProfessionalColorTable` from the neutral tokens of the current mode; icons from `branding/vdwolde/icons/states/` rendered to ICO (`scripts/BrandAssets.mjs`). Selection by `AppsUseLightTheme`.

## Gradio

See [gradio.md](gradio.md).

## Android TV

Static TTFs as lowercase `res/font/*.ttf`, tokens as `values/colors.xml` (neutral dark/light, signal), a home theme with a 2 px signal focus ring (the deep shade in Light Mode) (D-pad focus must be visible), launcher mipmaps and a 320 x 180 banner from `scripts/BrandAssets.mjs`. Text 14 sp or more (TV: 16 sp and up where the app already does).

## Docs and GitHub

README header/divider/footer from `branding/readme/` (`scripts/SyncBranding.ps1`); layout reference `branding/vdwolde/github/readme/full-readme-computer-cleaner-*.png`. Social preview `branding/vdwolde/github/social-preview/<slug>.png` is uploaded in the repo settings (GitHub has no API for it).
