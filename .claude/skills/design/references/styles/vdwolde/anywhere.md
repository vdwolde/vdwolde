# vdWolde anywhere: per-stack recipes

Read [SPEC.md](SPEC.md) first. Values come from `branding/vdwolde/brand.json` (or `snapshot/` when that is not reachable).
Verify every recipe by building and screenshotting both modes; nothing here is verified by being written down.

## Web, vanilla CSS or Vite

1. Copy `branding/vdwolde/fonts/sora/` and `branding/vdwolde/fonts/dm-sans/` (the css, `web/*-latin-*.woff2`, `OFL.txt`) into the project; link both css files.
2. Copy `branding/vdwolde/tokens/tokens.css` and `web/vdwolde.css` (this folder); load tokens before vdwolde.css.
3. `<html data-signal="<colour>">`; `<body class="vdw-lit-page" data-glow="ready">` (the lit lower edge of the window: `rest`, `ready` or `working`). Inside it at most one `.vdw-lit` card or control. `.vdw-working` on the one element that is working (the Rim Light). Optional `data-mode` when the app has its own switch.
4. Use the component classes of vdwolde.css: `.vdw-button` (`-primary`, `-ghost`, `-lg`, `-sm`), `.vdw-field`, `.vdw-card`, `.vdw-badge` (`-ok`, `-warn`, `-danger`, `-info`), `.vdw-empty`, `.vdw-skeleton`, `.vdw-credit`. Build the rest from `var(--surface)`, `var(--text)`, `var(--edge)`, `var(--signal)`, `var(--signal-text)`; radii `var(--radius-*)`; motion `var(--duration-*)` and `var(--ease-enter)`.
5. Focus ring, reduced motion and tabular figures are in vdwolde.css; do not remove `:focus-visible`. It gives the soft corner with zero specificity, so a box keeps the radius of its own selector. An invalid field with keyboard focus keeps its danger edge and takes a 2 px `--signal-ring` outline, 2 px outside it.
6. Favicon: `branding/vdwolde/icons/<slug>/<slug>.ico` and the SVG; apple-touch and PWA icons from `scripts/BrandAssets.mjs` (the project's `.state/branding/<slug>/`).

## Tailwind v4 + shadcn on Base UI

Keep the shadcn preset's token structure and map the semantic tokens onto the guide (`templates/archetypes/nextjs-web/src/app/brand/theme.css`): `--background` = ground, `--card` = surface, `--primary` = the signal UI fill with `--on-signal` text on it, `--ring` = the text shade of the signal (light in Dark Mode, deep in Light Mode), `--accent` = the neutral hover, `--border` = edge, `--input` = control edge. Fonts through `next/font/local` (Next) or the css imports (Vite). Never `shadcn init` over an existing stylesheet (web-ui-baseline skill).

Copy `brand/theme.css`, `brand/shadcn.css` and `tokens.css` from a React starter and import `theme.css` after the
Tailwind stylesheet. `theme.css` maps the shadcn variables, follows the class `.dark` (not the system) and draws the light.
`shadcn.css` shapes the components by `group/button`, `group/toggle` and `data-slot`, so `npx shadcn add` needs no edit.
Rules that only add sit in `@layer components` (a utility wins); rules that replace a preset class sit in `@layer brand`
and name that class (the rule lets go when `cn()` drops it). A utility with a variant on such a property needs `!`.

| Need | Use |
| --- | --- |
| Light of the page | `<body class="vdw-lit-page" data-glow="ready">`; `rest` or `working`; a page may set it on `<main data-glow>` |
| The one card that matters | `<Card className="vdw-lit" data-glow="ready">` |
| Something really running | `vdw-working` on a button, card or InputGroup, only while it runs |
| Primary action | the default `Button`, once per view |
| Sizes | `size="lg"` 54 px, default 40 px, `size="sm"` 32 px |

Traps:
- The menu preset `translucent` paints a destructive item neutral with `!important` utilities; only an `!important` rule in an
  earlier layer beats it (`@layer base` in `shadcn.css`).
- react-spring resolves `var()` in a style string from `<html>`. Give it a number in a custom property and do the maths in CSS.

## WPF

1. Copy `wpf/VdWolde.Dark.xaml`, `VdWolde.Light.xaml`, `HighContrast.xaml`, `BrandParts.xaml` and `wpf/signals/Signal.<Colour>.<Mode>.xaml` into `Themes/`; static TTFs from `branding/vdwolde/fonts/*/static/` into `Assets/Fonts/` as `Resource`. Copy `Infrastructure/Energy.cs` from `templates/archetypes/dotnet-wpf/`: `BrandParts.xaml` does not load without it. Copy them together, and again after a change of the recipe.
2. Merge in `App.xaml` in this order: neutrals, signal, parts. Copy `Infrastructure/AppTheme.cs` from `templates/archetypes/dotnet-wpf/`: it swaps every `*.Dark.xaml` entry with its Light twin while the app runs, adds `HighContrast.xaml` last for a contrast theme, and makes the title bar buttons work.
3. Light shows state (`xmlns:energy="clr-namespace:EnergyLight"`). `VdW.Window` draws the title bar and the light on the lower edge: `energy:Energy.Glow="Rest|Ready|Working"`, default Ready; `VdW.Window.Dialog` has none. A window with its own frame puts `<Control Style="{StaticResource VdW.Light}" Tag="{Binding Glow}"/>` as the first child of its root grid. The one card that matters now is `<ContentControl Style="{StaticResource VdW.Card.Live}" energy:Energy.Glow="Ready">`; its corners are `VdW.CardCorners` (24; set 16 in its `Resources` for a card inside another shape), and its light is clipped to them at any height. A rounded surface of the app's own puts the light in a `Grid` with `energy:Energy.ClipToBorder="True"` inside its `Border`: `ClipToBounds` clips a square. A light is right in the first frame and only fades when it changes, so a host that never shows the window can render it. The Rim Light is `energy:Energy.IsWorking="{Binding RunCommand.IsRunning}"` on a button, a `VdW.TextBox` or a `VdW.Card.Live`; it takes the place of the border, stands still under reduced motion and stops turning while the window is minimised. A window shows one ring: when two things work, the one that started last has it, and it goes back when that one is ready. Examples side by side on one page take `energy:Energy.IsView="True"`. Muted text in the lit edge takes `energy:Energy.TextOnLight="True"`. Use `{DynamicResource VdW.*}`.
4. Text styles `VdW.Text.*`; focus `VdW.FocusVisual` (40 px pill and 40 px rows), `.Large`, `.Small` (32 px, also check box, radio button and switch rows), `.Card`, `.Inset`, `.Item`; controls `VdW.Button.Primary`, `.Secondary`, `.Ghost` (each with `.Small`; Primary also `.Large`), `VdW.Button.Danger` and `.Danger.Small` (only for what deletes or cannot be undone: the flat danger colour with the ink label), `VdW.TextBox`, `VdW.CheckBox`, `VdW.RadioButton`, `VdW.Switch`, `VdW.ComboBox`, `VdW.ProgressBar`, `VdW.ScrollBar`, `VdW.ToolTip`, `VdW.Card`, `VdW.Card.Live`, `VdW.Link`; fonts "Sora" and "DM Sans" resolve through the pack URI in BrandParts (probe-verified with static files; compiled XAML only). WPF has no conic gradient and no inset shadow: the ring is two turning gradient layers, the glow a `DrawingBrush` computed from `brand.json` by `scripts/SyncBranding.ps1 -Kit`. Use a `BlurEffect`, not a `DropShadowEffect`, for a soft glow: the shadow came out darker than the CSS recipe.
5. Icon: `<ApplicationIcon>` and window `Icon` from `branding/vdwolde/icons/<slug>/<slug>.ico`; `branding/launcher.ico`.
6. A pill (chip, bar, scroll thumb): write half the height as `CornerRadius` (`VdW.RadiusControlLarge` 27, `VdW.RadiusControl` 20, `VdW.RadiusControlSmall` 16). `VdW.RadiusPill` (999) draws an ellipse on a WPF `Border`. A button takes its corners from its style, not its height: under 40 px use `.Small` (32); a button with wrapped text or another height sets `VdW.ButtonRadius` in its own `Resources` (16 for more than one line, with `VdW.FocusVisual.Small`; half the height for one line). A string or unstyled `TextBlock` label takes the colour of the button, also when the app has its own `TextBlock` style. The label of a `VdW.CheckBox`, `VdW.RadioButton` or `VdW.Switch` follows the `TextBlock` style of the app (so that it can wrap): when that style sets `Foreground`, bind the colour of a box that can be disabled yourself.

## Avalonia

There is no kit file for Avalonia; TV Cleaner is the worked example (`Themes/Brand.axaml`, `Views/Rim.cs`). The light is a
`BoxShadows` value made from `brand.json glow.recipe`. Two things differ from CSS, and both give a wrong light with no error:

- **Order.** CSS paints the first shadow on top, Avalonia the last. Reverse each list, or the wide layers cover the hot line.
- **Blur.** Avalonia's sigma is `0.288675 * blur + 0.5`, that of CSS `blur / 2`. So `blur = (css / 2 - 0.5) / 0.288675`.

Compare the lower 80 pixels of a window with the web recipe in both modes: the difference stays under 5 of 255 per channel.
Give every state the same number of layers, or a change of state cannot fade.

## WinForms tray

Menu renderer: subclass `ToolStripProfessionalRenderer` with a `ProfessionalColorTable` from the neutral tokens of the current mode; icons from `branding/vdwolde/icons/states/` rendered to ICO (`scripts/BrandAssets.mjs`). Selection by `AppsUseLightTheme`.

## Gradio

See [gradio.md](gradio.md).

## Android TV

Static TTFs as lowercase `res/font/*.ttf`, tokens as `values/colors.xml` (neutral dark/light, signal), a home theme with a 2 px focus line in the text shade of the signal (light in Dark Mode, deep in Light Mode) (D-pad focus must be visible), launcher mipmaps and a 320 x 180 banner from `scripts/BrandAssets.mjs`. Text 14 sp or more (TV: 16 sp and up where the app already does).

## Docs and GitHub

README header/divider/footer from `branding/readme/` (`scripts/SyncBranding.ps1`); layout reference `branding/vdwolde/github/readme/full-readme-computer-cleaner-*.png`. Social preview `branding/vdwolde/github/social-preview/<slug>.png` is uploaded in the repo settings (GitHub has no API for it).
